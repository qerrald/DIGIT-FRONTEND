<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Student;
use App\Models\StudentGuardian;
use App\Models\User;
use App\Support\DigitScope;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

/**
 * P-SPEC 1.1 Login (3x Lockout 15 menit), 1.4 Registrasi Mandiri (PENDING), 1.5 Ubah Sandi, 1.6 Kelas Guru.
 */
class AuthController extends Controller
{
    public function login(Request $request): JsonResponse
    {
        $identifier = mb_strtolower(trim((string) $request->input('identifier', '')));
        $password = (string) $request->input('password', '');

        if ($identifier === '') {
            return response()->json(['message' => 'Masukkan username atau email Anda.', 'field' => 'username'], 422);
        }
        if ($password === '') {
            return response()->json(['message' => 'Masukkan kata sandi Anda.', 'field' => 'password'], 422);
        }

        $user = User::whereRaw('LOWER(username) = ? OR LOWER(email) = ?', [$identifier, $identifier])->first();
        if (!$user) {
            return response()->json(['message' => 'Username, email, atau kata sandi belum cocok.'], 422);
        }

        /* P-SPEC 1.1 & ST-4: Lockout 3x gagal -> kunci 15 menit */
        if ($user->isLocked()) {
            $mins = max(1, (int) ceil(now()->diffInSeconds($user->locked_until, false) / 60));

            return response()->json([
                'message' => "Akun sementara terkunci karena 3 kali gagal login. Coba lagi dalam {$mins} menit atau hubungi Admin sekolah.",
            ], 423);
        }

        /* Reset stale lockout window before checking */
        if ($user->locked_until !== null && now()->gte($user->locked_until)) {
            $user->failed_attempts = 0;
            $user->locked_until = null;
            $user->save();
        }

        if (!Hash::check($password, $user->password_hash)) {
            $user->failed_attempts = $user->failed_attempts + 1;
            if ($user->failed_attempts >= 3) {
                $user->locked_until = now()->addMinutes(15);
                $user->save();

                return response()->json([
                    'message' => 'Akun terkunci selama 15 menit karena 3 kali gagal login. Hubungi Admin sekolah jika perlu dibuka lebih cepat.',
                ], 423);
            }
            $sisa = 3 - $user->failed_attempts;
            $user->save();

            return response()->json([
                'message' => "Username, email, atau kata sandi belum cocok. Sisa percobaan: {$sisa} kali.",
            ], 422);
        }

        if ($user->status === 'pending') {
            return response()->json(['message' => 'Akun Anda masih menunggu persetujuan admin sekolah.'], 403);
        }
        if ($user->status !== 'active') {
            return response()->json(['message' => 'Akun Anda sedang nonaktif atau ditolak oleh admin sekolah.'], 403);
        }

        $user->failed_attempts = 0;
        $user->locked_until = null;
        $user->save();

        Auth::login($user);
        $request->session()->regenerate();

        $redirect = $user->must_change_password
            ? '/ubah-sandi'
            : DigitScope::homeFor((int) $user->role_id);

        return response()->json([
            'message' => 'Login berhasil.',
            'redirect' => $redirect,
            'user' => [
                'user_id' => $user->user_id,
                'role_id' => $user->role_id,
                'full_name' => $user->full_name,
                'must_change_password' => $user->must_change_password,
            ],
        ]);
    }

    /**
     * P-SPEC 1.4 Registrasi Mandiri (Keputusan A1):
     * Orang Tua (role 3), Guru (role 2), & Kepsek (role 4) boleh mendaftar mandiri;
     * SEMUA pendaftar masuk status PENDING dan wajib disetujui Admin.
     * Orang Tua wajib validasi NIS + Tanggal Lahir siswa aktif & langsung dikaitkan ke student_guardians.
     */
    public function register(Request $request): JsonResponse
    {
        $fullName = trim((string) $request->input('full_name', ''));
        $username = trim((string) $request->input('username', ''));
        $email = trim((string) $request->input('email', ''));
        $password = (string) $request->input('password', '');
        $password2 = (string) $request->input('password2', '');
        $roleId = (int) $request->input('role_id', 3);
        $nis = trim((string) $request->input('nis', ''));
        $dob = trim((string) $request->input('dob', ''));
        $rel = trim((string) $request->input('relationship', 'mother'));

        if (!in_array($roleId, [2, 3, 4], true)) {
            return response()->json(['message' => 'Peran yang dipilih tidak dapat didaftarkan secara mandiri.'], 422);
        }
        if ($fullName === '') {
            return response()->json(['message' => 'Nama lengkap wajib diisi.', 'field' => 'full_name'], 422);
        }
        if ($username === '') {
            return response()->json(['message' => 'Username wajib diisi.', 'field' => 'username'], 422);
        }
        if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return response()->json(['message' => 'Tulis alamat email yang valid, misalnya nama@email.com.', 'field' => 'email'], 422);
        }
        if (mb_strlen($password) < 6) {
            return response()->json(['message' => 'Kata sandi minimal 6 karakter.', 'field' => 'password'], 422);
        }
        if ($password !== $password2) {
            return response()->json(['message' => 'Konfirmasi kata sandi belum sama.', 'field' => 'password2'], 422);
        }

        $dup = User::whereRaw('LOWER(username) = ? OR LOWER(email) = ?', [
            mb_strtolower($username),
            mb_strtolower($email),
        ])->exists();
        if ($dup) {
            return response()->json(['message' => 'Username atau email tersebut sudah terdaftar. Gunakan data lain atau masuk ke akun Anda.'], 422);
        }

        $student = null;
        if ($roleId === 3) {
            if ($nis === '') {
                return response()->json(['message' => 'NIS anak wajib diisi.', 'field' => 'nis'], 422);
            }
            if ($dob === '') {
                return response()->json(['message' => 'Tanggal lahir anak wajib diisi.', 'field' => 'dob'], 422);
            }
            if (!in_array($rel, ['father', 'mother', 'guardian'], true)) {
                return response()->json(['message' => 'Pilih hubungan dengan anak yang valid.', 'field' => 'relationship'], 422);
            }
            $student = Student::where('student_number', $nis)
                ->whereDate('birth_date', $dob)
                ->where('status', 'active')
                ->first();
            if (!$student) {
                return response()->json(['message' => 'NIS dan tanggal lahir belum cocok dengan data siswa aktif. Periksa kembali kartu pelajar anak.'], 422);
            }
        }

        $created = DB::transaction(function () use ($roleId, $fullName, $username, $email, $password, $student, $rel) {
            $user = User::create([
                'role_id' => $roleId,
                'full_name' => $fullName,
                'username' => $username,
                'email' => $email,
                'password_hash' => Hash::make($password),
                'status' => 'pending',
                'must_change_password' => false,
                'teacher_class' => '',
            ]);

            if ($student) {
                StudentGuardian::firstOrCreate(
                    ['student_id' => $student->student_id, 'user_id' => $user->user_id],
                    ['relationship' => $rel]
                );
            }

            return $user;
        });

        $msg = $roleId === 3
            ? 'Pendaftaran akun orang tua berhasil dan data anak telah terverifikasi. Akun Anda berstatus menunggu dan akan aktif setelah disetujui admin sekolah.'
            : 'Pendaftaran berhasil. Akun Anda akan aktif setelah disetujui admin sekolah.';

        return response()->json([
            'message' => $msg,
            'user_id' => $created->user_id,
            'status' => $created->status,
        ], 201);
    }

    public function logout(Request $request): JsonResponse
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json(['message' => 'Berhasil keluar.', 'redirect' => '/login']);
    }

    /** P-SPEC 1.5 Ubah Kata Sandi */
    public function changePassword(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();
        $current = (string) $request->input('current', '');
        $baru = (string) $request->input('baru', '');
        $konfirmasi = (string) $request->input('konfirmasi', '');

        if (!Hash::check($current, $user->password_hash)) {
            return response()->json(['message' => 'Kata sandi saat ini belum sesuai.'], 422);
        }
        if (mb_strlen($baru) < 6) {
            return response()->json(['message' => 'Kata sandi baru minimal 6 karakter.'], 422);
        }
        if ($baru === $current) {
            return response()->json(['message' => 'Kata sandi baru harus berbeda dari kata sandi saat ini.'], 422);
        }
        if ($baru !== $konfirmasi) {
            return response()->json(['message' => 'Konfirmasi kata sandi baru belum sama.'], 422);
        }

        $user->password_hash = Hash::make($baru);
        $user->must_change_password = false;
        $user->save();

        return response()->json([
            'message' => 'Kata sandi berhasil diperbarui.',
            'redirect' => DigitScope::homeFor((int) $user->role_id),
        ]);
    }

    /** P-SPEC 1.6 Atur Kelas Aktif Guru */
    public function setTeacherClass(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();
        if ($user->role_id !== 2) {
            return response()->json(['message' => 'Hanya guru yang dapat memilih kelas aktif.'], 403);
        }
        $kelas = trim((string) $request->input('teacher_class', ''));
        if ($kelas === '' || !in_array($kelas, DigitScope::availableClasses(), true)) {
            return response()->json(['message' => 'Pilih kelas yang valid.'], 422);
        }

        $user->teacher_class = $kelas;
        $user->save();

        return response()->json([
            'message' => "Kelas aktif diatur ke {$kelas}.",
            'db' => DigitScope::bootstrap($user),
        ]);
    }

    public function bootstrap(): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();

        return response()->json(DigitScope::bootstrap($user));
    }
}
