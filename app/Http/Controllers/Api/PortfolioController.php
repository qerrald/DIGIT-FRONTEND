<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Activity;
use App\Models\Portfolio;
use App\Models\Student;
use App\Models\User;
use App\Support\DigitScope;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

/**
 * P-SPEC 5.2 Upload Media (Gambar JPG/PNG/WebP maks 5 MB), 5.3 Kelola Portofolio (XOR Target + Delete), 5.5 Verifikasi.
 */
class PortfolioController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        return $this->savePortfolio($request, null);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $por = Portfolio::find($id);
        if (!$por) {
            return response()->json(['message' => 'Karya portofolio tidak ditemukan.'], 404);
        }

        /** @var User $actor */
        $actor = Auth::user();
        if (!$this->teacherOwnsPortfolio($actor, $por)) {
            return response()->json(['message' => 'Anda hanya dapat mengubah karya portofolio pada kelas aktif Anda.'], 403);
        }

        return $this->savePortfolio($request, $por);
    }

    private function teacherOwnsPortfolio(User $actor, Portfolio $por): bool
    {
        if ($por->class_name && $por->class_name === $actor->teacher_class) {
            return true;
        }
        if ($por->student_id) {
            $st = Student::find($por->student_id);

            return $st && $st->class_name === $actor->teacher_class;
        }

        return false;
    }

    private function savePortfolio(Request $request, ?Portfolio $por): JsonResponse
    {
        /** @var User $actor */
        $actor = Auth::user();
        $isNew = $por === null;

        $activityId = (int) $request->input('activity_id', 0);
        $title = trim((string) $request->input('title', ''));
        $description = trim((string) $request->input('description', ''));
        $target = (string) $request->input('target', '');
        $studentId = $request->input('student_id');
        $className = trim((string) $request->input('class_name', ''));

        if (!Activity::where('activity_id', $activityId)->exists()) {
            return response()->json(['message' => 'Kegiatan wajib dipilih.'], 422);
        }
        if ($title === '') {
            return response()->json(['message' => 'Judul karya wajib diisi.'], 422);
        }

        /* Enforce strict XOR target: student XOR class */
        $resolvedStudentId = null;
        $resolvedClassName = null;
        if ($target === 'student') {
            $sid = (int) $studentId;
            $st = Student::where('student_id', $sid)->where('class_name', $actor->teacher_class)->first();
            if (!$st) {
                return response()->json(['message' => 'Pilih siswa valid dari kelas aktif Anda.'], 422);
            }
            $resolvedStudentId = $st->student_id;
        } elseif ($target === 'class') {
            if ($className !== $actor->teacher_class) {
                return response()->json(['message' => 'Target kelas harus sesuai dengan kelas aktif Anda.'], 422);
            }
            $resolvedClassName = $className;
        } else {
            return response()->json(['message' => 'Pilih tepat satu target: satu siswa atau satu kelas.'], 422);
        }

        if ($isNew && !$request->hasFile('file')) {
            return response()->json(['message' => 'Foto karya wajib diunggah.'], 422);
        }

        $fileAttrs = [];
        $oldFileUrl = $isNew ? null : $por->file_path;
        if ($request->hasFile('file')) {
            /* Keputusan A3: Khusus gambar JPG/PNG/WebP maks 5 MB (5120 KB) */
            $request->validate([
                'file' => ['file', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            ], [
                'file.mimes' => 'File karya harus berupa gambar (JPG, PNG, atau WebP).',
                'file.max' => 'Ukuran foto karya maksimal 5 MB.',
            ]);
            $file = $request->file('file');
            $ext = strtolower($file->getClientOriginalExtension() ?: 'jpg');
            $stored = $file->storeAs('portfolios', Str::uuid() . '.' . $ext, 'public');
            $fileAttrs = [
                'file_path' => '/storage/' . $stored,
                'file_name' => $file->getClientOriginalName(),
                'file_type' => $file->getMimeType() ?: 'image/jpeg',
                'file_size' => (int) $file->getSize(),
            ];
            if ($oldFileUrl) {
                DigitScope::deletePublicUrl($oldFileUrl);
            }
        }

        $attrs = array_merge([
            'activity_id' => $activityId,
            'title' => $title,
            'description' => $description,
            'student_id' => $resolvedStudentId,
            'class_name' => $resolvedClassName,
            'verification_status' => 'pending',
            'verified_by' => null,
            'revision_note' => '',
        ], $fileAttrs);

        if ($isNew) {
            $por = Portfolio::create(array_merge($attrs, [
                'uploaded_by' => $actor->user_id,
                'uploaded_at' => now(),
            ]));
        } else {
            $por->update($attrs);
        }

        return response()->json([
            'message' => 'Karya disimpan dan menunggu verifikasi Kepala Sekolah.',
            'portfolio_id' => $por->portfolio_id,
            'db' => DigitScope::bootstrap($actor),
        ], $isNew ? 201 : 200);
    }

    public function destroy(int $id): JsonResponse
    {
        $por = Portfolio::find($id);
        if (!$por) {
            return response()->json(['message' => 'Karya portofolio tidak ditemukan.'], 404);
        }

        /** @var User $actor */
        $actor = Auth::user();
        if (!$this->teacherOwnsPortfolio($actor, $por)) {
            return response()->json(['message' => 'Anda hanya dapat menghapus karya pada kelas aktif Anda.'], 403);
        }

        DigitScope::deletePublicUrl($por->file_path);
        $por->delete(); // Cascade deletes comments

        return response()->json([
            'message' => 'Karya dihapus.',
            'db' => DigitScope::bootstrap($actor),
        ]);
    }

    public function verify(Request $request, int $id): JsonResponse
    {
        $por = Portfolio::find($id);
        if (!$por || $por->verification_status !== 'pending') {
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
        $por->verification_status = $decision;
        $por->verified_by = $actor->user_id;
        $por->revision_note = $decision === 'revision' ? $note : '';
        $por->save();

        return response()->json([
            'message' => $decision === 'approved'
                ? 'Karya disetujui dan tampil untuk orang tua.'
                : 'Permintaan revisi dikirim ke guru.',
            'db' => DigitScope::bootstrap($actor),
        ]);
    }
}
