<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Activity;
use App\Models\Attendance;
use App\Models\Development;
use App\Models\Portfolio;
use App\Models\Student;
use App\Models\StudentReport;
use App\Models\User;
use App\Support\DigitScope;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

/**
 * P-SPEC 7.1 Simpan Draft Rapor, 7.2 Ajukan Rapor Kelas, 7.3 Verifikasi Rapor Semester (ketat dari pending).
 */
class StudentReportController extends Controller
{
    public static function currentSemester(): string
    {
        $m = (int) now()->format('n');
        $y = (int) now()->format('Y');

        return $m >= 7
            ? "Ganjil {$y}/" . ($y + 1)
            : 'Genap ' . ($y - 1) . "/{$y}";
    }

    /**
     * Hitung rentang tanggal eksplisit berdasarkan label semester (memperbaiki bug lintas tahun).
     * Contoh: "Ganjil 2026/2027" -> 2026-07-01..2026-12-31; "Genap 2026/2027" -> 2027-01-01..2027-06-30.
     *
     * @return array{0: string, 1: string}
     */
    public static function semesterDateRange(string $semester): array
    {
        if (preg_match('/^(Ganjil|Genap)\s+(\d{4})\/(\d{4})$/i', trim($semester), $m)) {
            $term = strtolower($m[1]);
            $y1 = (int) $m[2];
            $y2 = (int) $m[3];
            if ($term === 'ganjil') {
                return ["{$y1}-07-01", "{$y1}-12-31"];
            }

            return ["{$y2}-01-01", "{$y2}-06-30"];
        }

        $y = (int) now()->format('Y');

        return str_contains(strtolower($semester), 'ganjil')
            ? ["{$y}-07-01", "{$y}-12-31"]
            : ["{$y}-01-01", "{$y}-06-30"];
    }

    private function buildSnapshot(Student $s, string $semester): array
    {
        [$start, $end] = self::semesterDateRange($semester);

        $attRows = Attendance::where('student_id', $s->student_id)
            ->whereBetween('attendance_date', [$start, $end])
            ->get();
        $attCount = ['present' => 0, 'excused' => 0, 'sick' => 0, 'absent' => 0];
        foreach ($attRows as $a) {
            $attCount[$a->attendance_status] = ($attCount[$a->attendance_status] ?? 0) + 1;
        }

        $devRows = Development::where('student_id', $s->student_id)
            ->where('verification_status', 'approved')
            ->whereBetween('record_date', [$start, $end])
            ->orderBy('record_date')
            ->get()
            ->map(fn (Development $d) => [
                'date' => $d->record_date->format('Y-m-d'),
                'aspect' => $d->development_aspect,
                'assessment' => $d->assessment,
            ])->values()->all();

        $activityMap = Activity::all()->keyBy('activity_id');
        $approvedPor = Portfolio::where('verification_status', 'approved')
            ->whereBetween('uploaded_at', [$start . ' 00:00:00', $end . ' 23:59:59'])
            ->where(function ($q) use ($s) {
                $q->where('student_id', $s->student_id)
                    ->orWhere('class_name', $s->class_name);
            })
            ->orderBy('uploaded_at')
            ->get()
            ->map(function (Portfolio $p) use ($activityMap) {
                $act = $activityMap->get($p->activity_id);

                return [
                    'title' => $p->title,
                    'description' => $p->description ?? '',
                    'file_path' => $p->file_path,
                    'file_name' => $p->file_name,
                    'uploaded_at' => $p->uploaded_at?->format('Y-m-d H:i:s'),
                    'activity_name' => $act?->activity_name ?? '(dihapus)',
                    'activity_date' => $act?->activity_date?->format('Y-m-d') ?? '',
                ];
            })->values()->all();

        $porActNames = collect($approvedPor)->pluck('activity_name')->all();
        $activities = Activity::whereBetween('activity_date', [$start, $end])
            ->where(function ($q) use ($s, $porActNames) {
                $q->where('class_name', $s->class_name)
                    ->orWhere('class_name', '')
                    ->orWhereIn('activity_name', $porActNames ?: ['__none__']);
            })
            ->orderBy('activity_date')
            ->get()
            ->map(fn (Activity $a) => [
                'activity_name' => $a->activity_name,
                'activity_date' => $a->activity_date->format('Y-m-d'),
                'description' => $a->description ?? '',
            ])->values()->all();

        return [
            'student' => [
                'student_id' => $s->student_id,
                'full_name' => $s->full_name,
                'student_number' => $s->student_number,
                'birth_date' => $s->birth_date->format('Y-m-d'),
                'gender' => $s->gender,
                'class_name' => $s->class_name,
                'photo_url' => $s->photo_url ?? '',
            ],
            'attendance' => $attCount,
            'attendance_total' => $attRows->count(),
            'development' => $devRows,
            'portfolios' => $approvedPor,
            'activities' => $activities,
        ];
    }

    /** P-SPEC 7.1 Simpan Draft Rapor Siswa */
    public function saveDraft(Request $request): JsonResponse
    {
        /** @var User $actor */
        $actor = Auth::user();
        $studentId = (int) $request->input('student_id', 0);
        $semester = trim((string) $request->input('semester', self::currentSemester()));
        $scoresInput = (array) $request->input('scores', []);

        $student = Student::where('student_id', $studentId)
            ->where('class_name', $actor->teacher_class)
            ->where('status', 'active')
            ->first();
        if (!$student) {
            return response()->json(['message' => 'Siswa aktif tidak ditemukan pada kelas Anda.'], 422);
        }

        $existing = StudentReport::where('student_id', $student->student_id)
            ->where('semester', $semester)
            ->first();
        if ($existing && in_array($existing->status, ['pending', 'approved'], true)) {
            return response()->json(['message' => 'Laporan ini sedang ditinjau atau sudah disetujui dan terkunci.'], 422);
        }

        $cleanScores = [];
        foreach (DigitScope::ASPECTS as $aspect) {
            $raw = $scoresInput[$aspect] ?? null;
            if (!is_numeric($raw) || (int) $raw != $raw || (int) $raw < 1 || (int) $raw > 10) {
                return response()->json(['message' => "Pilih nilai 1 sampai 10 untuk aspek \"{$aspect}\" terlebih dahulu."], 422);
            }
            $cleanScores[$aspect] = (int) $raw;
        }

        $snapshot = $this->buildSnapshot($student, $semester);

        $report = StudentReport::updateOrCreate(
            [
                'student_id' => $student->student_id,
                'semester' => $semester,
            ],
            [
                'teacher_id' => $actor->user_id,
                'class_name' => $actor->teacher_class,
                'status' => 'draft',
                'scores' => $cleanScores,
                'snapshot' => $snapshot,
                'revision_note' => '',
            ]
        );

        return response()->json([
            'message' => "Draft laporan {$student->full_name} tersimpan.",
            'report_id' => $report->report_id,
            'db' => DigitScope::bootstrap($actor),
        ]);
    }

    /** P-SPEC 7.2 Ajukan Rapor Kelas ke Kepala Sekolah */
    public function submitClass(Request $request): JsonResponse
    {
        /** @var User $actor */
        $actor = Auth::user();
        $semester = trim((string) $request->input('semester', self::currentSemester()));

        $kids = Student::where('class_name', $actor->teacher_class)
            ->where('status', 'active')
            ->orderBy('student_id')
            ->get();
        if ($kids->isEmpty()) {
            return response()->json(['message' => 'Tidak ada siswa aktif di kelas ini.'], 422);
        }

        $existingMap = StudentReport::whereIn('student_id', $kids->pluck('student_id'))
            ->where('semester', $semester)
            ->get()
            ->keyBy('student_id');

        $missing = [];
        foreach ($kids as $s) {
            if (!$existingMap->has($s->student_id)) {
                $missing[] = $s->full_name;
            }
        }
        if (!empty($missing)) {
            return response()->json([
                'message' => 'Simpan laporan seluruh siswa terlebih dahulu: ' . implode(', ', $missing),
            ], 422);
        }

        $submitted = 0;
        DB::transaction(function () use ($kids, $existingMap, $semester, &$submitted) {
            foreach ($kids as $s) {
                $rep = $existingMap->get($s->student_id);
                if ($rep && in_array($rep->status, ['draft', 'revision'], true)) {
                    $rep->snapshot = $this->buildSnapshot($s, $semester);
                    $rep->status = 'pending';
                    $rep->submitted_at = now();
                    $rep->revision_note = '';
                    $rep->save();
                    $submitted++;
                }
            }
        });

        if ($submitted === 0) {
            return response()->json(['message' => 'Tidak ada laporan berstatus draft atau revisi untuk diajukan.'], 422);
        }

        return response()->json([
            'message' => 'Seluruh laporan diajukan ke Kepala Sekolah.',
            'submitted_count' => $submitted,
            'db' => DigitScope::bootstrap($actor),
        ]);
    }

    /** P-SPEC 7.3 Verifikasi Rapor Semester (Kepala Sekolah — ketat dari pending) */
    public function verify(Request $request, int $id): JsonResponse
    {
        $rep = StudentReport::find($id);
        if (!$rep || $rep->status !== 'pending') {
            return response()->json(['message' => 'Laporan ini tidak ditemukan atau sudah diproses.'], 422);
        }

        $decision = (string) $request->input('decision', '');
        $note = trim((string) $request->input('revision_note', ''));
        if (!in_array($decision, ['approved', 'revision'], true)) {
            return response()->json(['message' => 'Keputusan verifikasi tidak valid.'], 422);
        }
        if ($decision === 'revision' && $note === '') {
            return response()->json(['message' => 'Catatan revisi untuk guru wajib diisi.'], 422);
        }

        /** @var User $actor */
        $actor = Auth::user();
        $rep->status = $decision;
        $rep->verified_by = $actor->user_id;
        $rep->verified_at = now();
        $rep->revision_note = $decision === 'revision' ? $note : '';
        $rep->save();

        return response()->json([
            'message' => $decision === 'approved'
                ? 'Laporan disetujui dan kini dapat dilihat orang tua.'
                : 'Laporan dikembalikan kepada guru untuk revisi.',
            'db' => DigitScope::bootstrap($actor),
        ]);
    }
}
