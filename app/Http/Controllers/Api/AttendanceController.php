<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Attendance;
use App\Models\Student;
use App\Models\User;
use App\Support\DigitScope;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

/**
 * P-SPEC 4.1 Input Satuan, 4.2 Batch Roll-Call (Upsert), 4.3 Ubah Absensi.
 */
class AttendanceController extends Controller
{
    private const VALID_STATUSES = ['present', 'excused', 'sick', 'absent'];

    public function store(Request $request): JsonResponse
    {
        /** @var User $actor */
        $actor = Auth::user();
        $studentId = (int) $request->input('student_id', 0);
        $date = trim((string) $request->input('attendance_date', ''));
        $status = (string) $request->input('attendance_status', '');
        $notes = trim((string) $request->input('notes', ''));

        $student = Student::where('student_id', $studentId)
            ->where('class_name', $actor->teacher_class)
            ->first();
        if (!$student) {
            return response()->json(['message' => 'Siswa tidak ditemukan pada kelas aktif Anda.'], 422);
        }
        if ($date === '' || $date > now()->toDateString()) {
            return response()->json(['message' => 'Tanggal absensi tidak boleh di masa depan.'], 422);
        }
        if (!in_array($status, self::VALID_STATUSES, true)) {
            return response()->json(['message' => 'Status kehadiran tidak valid.'], 422);
        }
        if (Attendance::where('student_id', $student->student_id)->whereDate('attendance_date', $date)->exists()) {
            return response()->json(['message' => 'Absensi siswa pada tanggal tersebut sudah tercatat.'], 422);
        }

        $att = Attendance::create([
            'student_id' => $student->student_id,
            'recorded_by' => $actor->user_id,
            'attendance_date' => $date,
            'attendance_status' => $status,
            'notes' => $notes,
        ]);

        return response()->json([
            'message' => 'Absensi berhasil disimpan.',
            'attendance_id' => $att->attendance_id,
            'db' => DigitScope::bootstrap($actor),
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $att = Attendance::find($id);
        if (!$att) {
            return response()->json(['message' => 'Catatan absensi tidak ditemukan.'], 404);
        }

        /** @var User $actor */
        $actor = Auth::user();
        $origStudent = Student::find($att->student_id);
        if (!$origStudent || $origStudent->class_name !== $actor->teacher_class) {
            return response()->json(['message' => 'Anda hanya dapat mengubah absensi siswa pada kelas aktif Anda.'], 403);
        }

        $studentId = (int) $request->input('student_id', $att->student_id);
        $date = trim((string) $request->input('attendance_date', ''));
        $status = (string) $request->input('attendance_status', '');
        $notes = trim((string) $request->input('notes', ''));

        $student = Student::where('student_id', $studentId)
            ->where('class_name', $actor->teacher_class)
            ->first();
        if (!$student) {
            return response()->json(['message' => 'Siswa tidak ditemukan pada kelas aktif Anda.'], 422);
        }
        if ($date === '' || $date > now()->toDateString()) {
            return response()->json(['message' => 'Tanggal absensi tidak boleh di masa depan.'], 422);
        }
        if (!in_array($status, self::VALID_STATUSES, true)) {
            return response()->json(['message' => 'Status kehadiran tidak valid.'], 422);
        }
        $dup = Attendance::where('student_id', $student->student_id)
            ->whereDate('attendance_date', $date)
            ->where('attendance_id', '!=', $att->attendance_id)
            ->exists();
        if ($dup) {
            return response()->json(['message' => 'Absensi siswa pada tanggal tersebut sudah tercatat.'], 422);
        }

        $att->update([
            'student_id' => $student->student_id,
            'recorded_by' => $actor->user_id,
            'attendance_date' => $date,
            'attendance_status' => $status,
            'notes' => $notes,
        ]);

        return response()->json([
            'message' => 'Absensi berhasil disimpan.',
            'db' => DigitScope::bootstrap($actor),
        ]);
    }

    /** P-SPEC 4.2 Batch Daily Roll-Call (Upsert seluruh kelas) */
    public function batch(Request $request): JsonResponse
    {
        /** @var User $actor */
        $actor = Auth::user();
        $date = trim((string) $request->input('attendance_date', ''));
        $items = (array) $request->input('items', []);

        if ($date === '' || $date > now()->toDateString()) {
            return response()->json(['message' => 'Tanggal absensi tidak boleh di masa depan.'], 422);
        }
        if (empty($items)) {
            return response()->json(['message' => 'Tidak ada siswa aktif untuk dicatat.'], 422);
        }

        $validStudentIds = Student::where('class_name', $actor->teacher_class)
            ->where('status', 'active')
            ->pluck('student_id')
            ->map(fn ($id) => (int) $id)
            ->all();

        foreach ($items as $item) {
            $sid = (int) ($item['student_id'] ?? 0);
            $st = (string) ($item['attendance_status'] ?? '');
            if (!in_array($sid, $validStudentIds, true)) {
                return response()->json(['message' => 'Terdapat siswa di luar kelas aktif Anda.'], 403);
            }
            if (!in_array($st, self::VALID_STATUSES, true)) {
                return response()->json(['message' => 'Status kehadiran tidak valid.'], 422);
            }
        }

        DB::transaction(function () use ($items, $date, $actor) {
            foreach ($items as $item) {
                Attendance::updateOrCreate(
                    [
                        'student_id' => (int) $item['student_id'],
                        'attendance_date' => $date,
                    ],
                    [
                        'recorded_by' => $actor->user_id,
                        'attendance_status' => (string) $item['attendance_status'],
                        'notes' => trim((string) ($item['notes'] ?? '')),
                    ]
                );
            }
        });

        $count = count($items);

        return response()->json([
            'message' => "Absensi {$count} siswa tanggal {$date} tersimpan.",
            'db' => DigitScope::bootstrap($actor),
        ]);
    }
}
