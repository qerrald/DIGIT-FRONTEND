<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Development;
use App\Models\Student;
use App\Models\User;
use App\Support\DigitScope;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

/**
 * P-SPEC 3.1 Input, 3.2 Ubah, 3.5 Verifikasi Perkembangan (ketat hanya dari pending).
 */
class DevelopmentController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        return $this->saveRecord($request, null);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $rec = Development::find($id);
        if (!$rec) {
            return response()->json(['message' => 'Catatan perkembangan tidak ditemukan.'], 404);
        }

        /** @var User $actor */
        $actor = Auth::user();
        $st = Student::find($rec->student_id);
        if (!$st || $st->class_name !== $actor->teacher_class) {
            return response()->json(['message' => 'Anda hanya dapat mengubah catatan siswa pada kelas aktif Anda.'], 403);
        }

        return $this->saveRecord($request, $rec);
    }

    private function saveRecord(Request $request, ?Development $rec): JsonResponse
    {
        /** @var User $actor */
        $actor = Auth::user();
        $studentId = (int) $request->input('student_id', 0);
        $recordDate = trim((string) $request->input('record_date', ''));
        $aspect = trim((string) $request->input('development_aspect', ''));
        $assessment = trim((string) $request->input('assessment', ''));

        $student = Student::where('student_id', $studentId)
            ->where('class_name', $actor->teacher_class)
            ->first();
        if (!$student) {
            return response()->json(['message' => 'Siswa tidak ditemukan pada kelas aktif Anda.'], 422);
        }
        if ($recordDate === '' || $recordDate > now()->toDateString()) {
            return response()->json(['message' => 'Tanggal pengamatan tidak boleh di masa depan.'], 422);
        }
        if (!in_array($aspect, DigitScope::ASPECTS, true)) {
            return response()->json(['message' => 'Aspek perkembangan tidak valid.'], 422);
        }
        if ($assessment === '') {
            return response()->json(['message' => 'Catatan pengamatan wajib diisi.'], 422);
        }

        $attrs = [
            'student_id' => $student->student_id,
            'record_date' => $recordDate,
            'development_aspect' => $aspect,
            'assessment' => $assessment,
            'verification_status' => 'pending',
            'verified_by' => null,
            'revision_note' => '',
        ];

        if ($rec === null) {
            $rec = Development::create(array_merge($attrs, ['created_by' => $actor->user_id]));
        } else {
            $rec->update($attrs);
        }

        return response()->json([
            'message' => 'Catatan disimpan dan menunggu verifikasi Kepala Sekolah.',
            'development_id' => $rec->development_id,
            'db' => DigitScope::bootstrap($actor),
        ], $rec->wasRecentlyCreated ? 201 : 200);
    }

    public function verify(Request $request, int $id): JsonResponse
    {
        $rec = Development::find($id);
        if (!$rec || $rec->verification_status !== 'pending') {
            return response()->json(['message' => 'Data ini tidak ditemukan atau sudah diverifikasi.'], 422);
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
        $rec->verification_status = $decision;
        $rec->verified_by = $actor->user_id;
        $rec->revision_note = $decision === 'revision' ? $note : '';
        $rec->save();

        return response()->json([
            'message' => $decision === 'approved'
                ? 'Catatan disetujui dan tampil untuk orang tua.'
                : 'Permintaan revisi dikirim ke guru.',
            'db' => DigitScope::bootstrap($actor),
        ]);
    }
}
