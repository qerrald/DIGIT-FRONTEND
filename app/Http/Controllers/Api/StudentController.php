<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Attendance;
use App\Models\Development;
use App\Models\Portfolio;
use App\Models\Student;
use App\Models\StudentGuardian;
use App\Models\StudentReport;
use App\Models\User;
use App\Support\DigitScope;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

/**
 * P-SPEC 2.1 - 2.4 Pengelolaan Data Siswa (Admin & Guru) + Guard Delete termasuk student_reports.
 */
class StudentController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        return $this->saveStudent($request, null);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $student = Student::find($id);
        if (!$student) {
            return response()->json(['message' => 'Data siswa tidak ditemukan.'], 404);
        }

        /** @var User $actor */
        $actor = Auth::user();
        if ($actor->role_id === 2 && $student->class_name !== $actor->teacher_class) {
            return response()->json(['message' => 'Guru hanya dapat mengubah siswa pada kelas aktifnya.'], 403);
        }

        return $this->saveStudent($request, $student);
    }

    private function saveStudent(Request $request, ?Student $student): JsonResponse
    {
        /** @var User $actor */
        $actor = Auth::user();
        $isNew = $student === null;

        $fullName = trim((string) $request->input('full_name', ''));
        $nis = trim((string) $request->input('student_number', ''));
        $className = $actor->role_id === 2
            ? $actor->teacher_class
            : trim((string) $request->input('class_name', ''));
        $birthDate = trim((string) $request->input('birth_date', ''));
        $gender = (string) $request->input('gender', 'female');
        $status = (string) $request->input('status', 'active');

        if ($fullName === '' || $nis === '' || $className === '' || $birthDate === '') {
            return response()->json(['message' => 'Nama lengkap, NIS, kelas, dan tanggal lahir wajib diisi.'], 422);
        }
        if (!in_array($gender, ['male', 'female'], true)) {
            return response()->json(['message' => 'Jenis kelamin tidak valid.'], 422);
        }
        if (!in_array($status, ['active', 'inactive'], true)) {
            return response()->json(['message' => 'Status siswa tidak valid.'], 422);
        }
        if ($birthDate > now()->toDateString()) {
            return response()->json(['message' => 'Tanggal lahir tidak boleh di masa depan.'], 422);
        }

        $dup = Student::where('student_number', $nis)
            ->when(!$isNew, fn ($q) => $q->where('student_id', '!=', $student->student_id))
            ->exists();
        if ($dup) {
            return response()->json(['message' => 'Siswa dengan NIS tersebut sudah terdaftar.'], 422);
        }

        $photoUrl = $isNew ? '' : ($student->photo_url ?? '');
        if ($request->hasFile('photo')) {
            $request->validate([
                'photo' => ['file', 'mimes:jpg,jpeg,png,webp', 'max:512'],
            ], [
                'photo.mimes' => 'Foto siswa harus berformat JPG, PNG, atau WebP.',
                'photo.max' => 'Ukuran foto siswa maksimal 500 KB.',
            ]);
            $file = $request->file('photo');
            $ext = strtolower($file->getClientOriginalExtension() ?: 'jpg');
            $stored = $file->storeAs('students', Str::uuid() . '.' . $ext, 'public');
            $oldUrl = $photoUrl;
            $photoUrl = '/storage/' . $stored;
            if ($oldUrl) {
                DigitScope::deletePublicUrl($oldUrl);
            }
        }

        $attrs = [
            'full_name' => $fullName,
            'student_number' => $nis,
            'class_name' => $className,
            'birth_date' => $birthDate,
            'gender' => $gender,
            'status' => $status,
            'photo_url' => $photoUrl,
        ];

        if ($isNew) {
            $student = Student::create($attrs);
        } else {
            $student->update($attrs);
        }

        return response()->json([
            'message' => $isNew ? 'Data siswa ditambahkan.' : 'Data siswa diperbarui.',
            'student_id' => $student->student_id,
            'db' => DigitScope::bootstrap($actor),
        ], $isNew ? 201 : 200);
    }

    public function destroy(int $id): JsonResponse
    {
        $student = Student::find($id);
        if (!$student) {
            return response()->json(['message' => 'Data siswa tidak ditemukan.'], 404);
        }

        /** @var User $actor */
        $actor = Auth::user();
        if ($actor->role_id === 2 && $student->class_name !== $actor->teacher_class) {
            return response()->json(['message' => 'Guru hanya dapat menghapus siswa pada kelas aktifnya.'], 403);
        }

        /* P-SPEC 2.3 (Fixed): Cek semua 4 tabel relasi akademik termasuk student_reports! */
        $used = Development::where('student_id', $student->student_id)->exists()
            || Attendance::where('student_id', $student->student_id)->exists()
            || Portfolio::where('student_id', $student->student_id)->exists()
            || StudentReport::where('student_id', $student->student_id)->exists();

        if ($used) {
            return response()->json([
                'message' => 'Siswa tidak dapat dihapus karena sudah memiliki catatan perkembangan, absensi, portofolio, atau rapor semester. Ubah status siswa ke Nonaktif.',
            ], 422);
        }

        DigitScope::deletePublicUrl($student->photo_url);
        StudentGuardian::where('student_id', $student->student_id)->delete();
        $student->delete();

        return response()->json([
            'message' => 'Data siswa dihapus.',
            'db' => DigitScope::bootstrap($actor),
        ]);
    }
}
