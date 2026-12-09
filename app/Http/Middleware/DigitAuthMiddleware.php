<?php

namespace App\Http\Middleware;

use App\Support\DigitScope;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

/**
 * P-SPEC 1.2 Validasi Hak Akses — Server-Side Role, Status, Forced Password & Teacher Class Guard.
 */
class DigitAuthMiddleware
{
    public function handle(Request $request, Closure $next, string ...$allowedRoles): Response
    {
        $user = Auth::user();
        $isApi = $request->is('api/*') || $request->expectsJson();

        if (!$user || $user->status !== 'active') {
            Auth::logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            if ($isApi) {
                return response()->json(['message' => 'Sesi login tidak valid atau akun nonaktif.'], 401);
            }

            return redirect('/login');
        }

        $isPasswordPage = $request->is('ubah-sandi') || $request->is('api/auth/*') || $request->is('api/bootstrap');
        if ($user->must_change_password && !$isPasswordPage) {
            if ($isApi) {
                return response()->json(['message' => 'Anda wajib mengganti kata sandi terlebih dahulu.', 'redirect' => '/ubah-sandi'], 403);
            }

            return redirect('/ubah-sandi');
        }

        $isGuruExempt = $request->is('dashboard-guru') || $request->is('ubah-sandi') || $request->is('api/auth/*') || $request->is('api/bootstrap');
        if ($user->role_id === 2 && $user->teacher_class === '' && !$isGuruExempt) {
            if ($isApi) {
                return response()->json(['message' => 'Pilih kelas aktif pada Beranda Guru terlebih dahulu.', 'redirect' => '/dashboard-guru'], 422);
            }

            return redirect('/dashboard-guru');
        }

        if (!empty($allowedRoles)) {
            $roles = array_map('intval', $allowedRoles);
            if (!in_array((int) $user->role_id, $roles, true)) {
                if ($isApi) {
                    return response()->json(['message' => 'Anda tidak memiliki hak akses untuk fitur ini.'], 403);
                }

                return redirect(DigitScope::homeFor((int) $user->role_id));
            }
        }

        return $next($request);
    }
}
