<?php

use App\Http\Controllers\Api\AccountController;
use App\Http\Controllers\Api\ActivityController;
use App\Http\Controllers\Api\AttendanceController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CommentController;
use App\Http\Controllers\Api\DevelopmentController;
use App\Http\Controllers\Api\PortfolioController;
use App\Http\Controllers\Api\StudentController;
use App\Http\Controllers\Api\StudentReportController;
use App\Http\Controllers\PageController;
use Illuminate\Support\Facades\Route;

/* === Halaman Publik === */
Route::get('/', [PageController::class, 'landing'])->name('home');
Route::get('/index.html', fn () => redirect('/'));
Route::get('/login', [PageController::class, 'login'])->name('login');
Route::get('/login.html', fn () => redirect('/login'));
Route::get('/daftar', [PageController::class, 'register'])->name('register');
Route::get('/daftar.html', fn () => redirect('/daftar'));

/* === Halaman Internal Terproteksi (P-SPEC 1.2) === */
Route::middleware(['digit.auth:1,2,3,4'])->group(function () {
    Route::get('/ubah-sandi', fn () => app(PageController::class)->show('ubah-sandi'));
    Route::get('/ubah-sandi.html', fn () => redirect('/ubah-sandi'));
});

Route::middleware(['digit.auth:1'])->group(function () {
    Route::get('/dashboard-admin', fn () => app(PageController::class)->show('dashboard-admin'));
    Route::get('/dashboard-admin.html', fn () => redirect('/dashboard-admin'));
    Route::get('/kelola-akun', fn () => app(PageController::class)->show('kelola-akun'));
    Route::get('/kelola-akun.html', fn () => redirect('/kelola-akun'));
});

Route::middleware(['digit.auth:2'])->group(function () {
    Route::get('/dashboard-guru', fn () => app(PageController::class)->show('dashboard-guru'));
    Route::get('/dashboard-guru.html', fn () => redirect('/dashboard-guru'));
    Route::get('/laporan-guru', fn () => app(PageController::class)->show('laporan-guru'));
    Route::get('/laporan-guru.html', fn () => redirect('/laporan-guru'));
});

Route::middleware(['digit.auth:3'])->group(function () {
    Route::get('/dashboard-ortu', fn () => app(PageController::class)->show('dashboard-ortu'));
    Route::get('/dashboard-ortu.html', fn () => redirect('/dashboard-ortu'));
    Route::get('/laporan-ortu', fn () => app(PageController::class)->show('laporan-ortu'));
    Route::get('/laporan-ortu.html', fn () => redirect('/laporan-ortu'));
});

Route::middleware(['digit.auth:4'])->group(function () {
    Route::get('/dashboard-kepsek', fn () => app(PageController::class)->show('dashboard-kepsek'));
    Route::get('/dashboard-kepsek.html', fn () => redirect('/dashboard-kepsek'));
    Route::get('/verifikasi-laporan', fn () => app(PageController::class)->show('verifikasi-laporan'));
    Route::get('/verifikasi-laporan.html', fn () => redirect('/verifikasi-laporan'));
    Route::get('/laporan', fn () => app(PageController::class)->show('laporan'));
    Route::get('/laporan.html', fn () => redirect('/laporan'));
});

Route::middleware(['digit.auth:1,2,4'])->group(function () {
    Route::get('/data-siswa', fn () => app(PageController::class)->show('data-siswa'));
    Route::get('/data-siswa.html', fn () => redirect('/data-siswa'));
});

Route::middleware(['digit.auth:2,3,4'])->group(function () {
    Route::get('/absensi', fn () => app(PageController::class)->show('absensi'));
    Route::get('/absensi.html', fn () => redirect('/absensi'));
    Route::get('/perkembangan', fn () => app(PageController::class)->show('perkembangan'));
    Route::get('/perkembangan.html', fn () => redirect('/perkembangan'));
    Route::get('/portofolio', fn () => app(PageController::class)->show('portofolio'));
    Route::get('/portofolio.html', fn () => redirect('/portofolio'));
});

Route::middleware(['digit.auth:2,4'])->group(function () {
    Route::get('/kegiatan', fn () => app(PageController::class)->show('kegiatan'));
    Route::get('/kegiatan.html', fn () => redirect('/kegiatan'));
});

/* === Same-Origin Session + CSRF JSON API === */
Route::prefix('api')->group(function () {
    /* Public Auth APIs */
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::post('/auth/register', [AuthController::class, 'register']);

    /* Authenticated APIs */
    Route::middleware(['digit.auth:1,2,3,4'])->group(function () {
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::post('/auth/change-password', [AuthController::class, 'changePassword']);
        Route::get('/bootstrap', [AuthController::class, 'bootstrap']);
    });

    /* Guru Class Switcher */
    Route::middleware(['digit.auth:2'])->group(function () {
        Route::post('/auth/teacher-class', [AuthController::class, 'setTeacherClass']);
    });

    /* Admin: Kelola Akun (P-SPEC 1.3) */
    Route::middleware(['digit.auth:1'])->group(function () {
        Route::post('/accounts', [AccountController::class, 'store']);
        Route::put('/accounts/{id}', [AccountController::class, 'update']);
        Route::post('/accounts/{id}/status', [AccountController::class, 'setStatus']);
        Route::post('/accounts/{id}/unlock', [AccountController::class, 'unlock']);
    });

    /* Admin & Guru: Data Siswa (P-SPEC 2.1 - 2.3) */
    Route::middleware(['digit.auth:1,2'])->group(function () {
        Route::post('/students', [StudentController::class, 'store']);
        Route::post('/students/{id}', [StudentController::class, 'update']);
        Route::delete('/students/{id}', [StudentController::class, 'destroy']);
    });

    /* Guru: Perkembangan, Absensi, Kegiatan, Portofolio, Rapor (P-SPEC 3.1-3.2, 4.1-4.3, 5.1-5.3, 7.1-7.2) */
    Route::middleware(['digit.auth:2'])->group(function () {
        Route::post('/development', [DevelopmentController::class, 'store']);
        Route::put('/development/{id}', [DevelopmentController::class, 'update']);

        Route::post('/attendance', [AttendanceController::class, 'store']);
        Route::put('/attendance/{id}', [AttendanceController::class, 'update']);
        Route::post('/attendance/batch', [AttendanceController::class, 'batch']);

        Route::post('/activities', [ActivityController::class, 'store']);
        Route::put('/activities/{id}', [ActivityController::class, 'update']);

        Route::post('/portfolios', [PortfolioController::class, 'store']);
        Route::post('/portfolios/{id}', [PortfolioController::class, 'update']);
        Route::delete('/portfolios/{id}', [PortfolioController::class, 'destroy']);

        Route::post('/reports/draft', [StudentReportController::class, 'saveDraft']);
        Route::post('/reports/submit-class', [StudentReportController::class, 'submitClass']);
    });

    /* Guru & Orang Tua: Diskusi 2 Arah Portofolio (P-SPEC 5.6) */
    Route::middleware(['digit.auth:2,3'])->group(function () {
        Route::post('/portfolios/{id}/comments', [CommentController::class, 'store']);
    });

    /* Kepala Sekolah: Verifikasi Perkembangan, Portofolio, & Rapor (P-SPEC 3.5, 5.5, 7.3) */
    Route::middleware(['digit.auth:4'])->group(function () {
        Route::post('/development/{id}/verify', [DevelopmentController::class, 'verify']);
        Route::post('/portfolios/{id}/verify', [PortfolioController::class, 'verify']);
        Route::post('/reports/{id}/verify', [StudentReportController::class, 'verify']);
    });
});
