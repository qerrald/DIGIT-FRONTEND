<?php

namespace Tests\Feature;

use App\Http\Controllers\Api\StudentReportController;
use App\Models\Comment;
use App\Models\Development;
use App\Models\Portfolio;
use App\Models\Student;
use App\Models\StudentGuardian;
use App\Models\StudentReport;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class DigitWorkflowTest extends TestCase
{
    use RefreshDatabase;

    private string $tinyPng;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
        $this->tinyPng = base64_decode(
            'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
        );
    }

    private function fakePng(string $name = 'karya.png'): UploadedFile
    {
        return UploadedFile::fake()->createWithContent($name, $this->tinyPng);
    }

    public function test_public_pages_and_guest_redirects(): void
    {
        $this->get('/')->assertStatus(200)->assertSee('TK Telkom Mojokerto');
        $this->get('/login')->assertStatus(200)
            ->assertDontSee('Akses cepat akun demo')
            ->assertDontSee('parent-role-wrap');
        $this->get('/daftar')->assertStatus(200);

        $this->get('/dashboard-admin')->assertRedirect('/login');
        $this->get('/dashboard-guru')->assertRedirect('/login');
        $this->get('/dashboard-ortu')->assertRedirect('/login');
        $this->get('/dashboard-kepsek')->assertRedirect('/login');
        $this->get('/kelola-akun')->assertRedirect('/login');

        $this->getJson('/api/bootstrap')->assertStatus(401);
    }

    public function test_login_lockout_after_three_failures_and_admin_unlock(): void
    {
        for ($i = 1; $i <= 2; $i++) {
            $this->postJson('/api/auth/login', [
                'identifier' => 'rina.wulandari',
                'password' => 'salah-terus',
            ])->assertStatus(422);
        }

        /* Percobaan gagal ke-3 -> 423 Locked selama 15 menit (ST-4 / P-SPEC 1.1) */
        $this->postJson('/api/auth/login', [
            'identifier' => 'rina.wulandari',
            'password' => 'salah-terus',
        ])->assertStatus(423);

        /* Meskipun password benar, tetap terkunci sebelum 15 menit atau dibuka Admin */
        $this->postJson('/api/auth/login', [
            'identifier' => 'rina.wulandari',
            'password' => 'guru123',
        ])->assertStatus(423);

        /* Login Admin lalu buka kunci akun Guru */
        $this->postJson('/api/auth/login', [
            'identifier' => 'budi.santoso',
            'password' => 'admin123',
        ])->assertStatus(200)->assertJsonPath('redirect', '/dashboard-admin');

        $this->postJson('/api/accounts/2/unlock')->assertStatus(200);
        $this->postJson('/api/auth/logout')->assertStatus(200);

        /* Guru kini dapat login kembali dan failed_attempts ter-reset */
        $this->postJson('/api/auth/login', [
            'identifier' => 'rina.wulandari',
            'password' => 'guru123',
        ])->assertStatus(200)->assertJsonPath('redirect', '/dashboard-guru');

        $guru = User::find(2);
        $this->assertSame(0, $guru->failed_attempts);
        $this->assertNull($guru->locked_until);
    }

    public function test_self_registration_requires_admin_approval_for_all_roles(): void
    {
        /* Role Admin (1) dilarang mendaftar mandiri */
        $this->postJson('/api/auth/register', [
            'role_id' => 1,
            'full_name' => 'Admin Palsu',
            'username' => 'fakeadmin',
            'email' => 'fake@tk-telkom.local',
            'password' => 'rahasia123',
        ])->assertStatus(422);

        /* Pendaftaran Orang Tua dengan NIS & tanggal lahir salah ditolak */
        $this->postJson('/api/auth/register', [
            'role_id' => 3,
            'full_name' => 'Bapak Bima',
            'username' => 'ortu_bima',
            'email' => 'bima.ortu@tk-telkom.local',
            'password' => 'rahasia123',
            'password2' => 'rahasia123',
            'nis' => '1002',
            'dob' => '2019-01-01',
            'relationship' => 'father',
        ])->assertStatus(422);

        /* Pendaftaran Orang Tua valid -> status PENDING (Keputusan A1) + student_guardians terbuat */
        $res = $this->postJson('/api/auth/register', [
            'role_id' => 3,
            'full_name' => 'Bapak Bima',
            'username' => 'ortu_bima',
            'email' => 'bima.ortu@tk-telkom.local',
            'password' => 'rahasia123',
            'password2' => 'rahasia123',
            'nis' => '1002',
            'dob' => '2020-07-02',
            'relationship' => 'father',
        ])->assertStatus(201);

        $parent = User::where('username', 'ortu_bima')->firstOrFail();
        $this->assertSame('pending', $parent->status);
        $this->assertTrue(
            StudentGuardian::where('student_id', 2)->where('user_id', $parent->user_id)->exists()
        );

        /* Belum bisa login sebelum disetujui Admin */
        $this->postJson('/api/auth/login', [
            'identifier' => 'ortu_bima',
            'password' => 'rahasia123',
        ])->assertStatus(403);

        /* Admin menyetujui akun orang tua */
        $this->actingAs(User::find(1))
            ->postJson('/api/accounts/' . $parent->user_id . '/status', ['status' => 'active'])
            ->assertStatus(200);

        /* Kini dapat login ke dashboard orang tua cukup dengan username + sandi */
        auth()->logout();
        $this->postJson('/api/auth/login', [
            'identifier' => 'ortu_bima',
            'password' => 'rahasia123',
        ])->assertStatus(200)->assertJsonPath('redirect', '/dashboard-ortu');
    }

    public function test_admin_guard_last_admin_and_forced_password_change(): void
    {
        $admin = User::find(1);

        /* Tidak boleh menonaktifkan Admin aktif terakhir */
        $this->actingAs($admin)
            ->postJson('/api/accounts/1/status', ['status' => 'inactive'])
            ->assertStatus(422);

        /* Buat akun Guru baru -> must_change_password = true */
        $create = $this->actingAs($admin)->postJson('/api/accounts', [
            'role_id' => 2,
            'full_name' => 'Bu Maya',
            'username' => 'maya',
            'email' => 'maya@tk-telkom.local',
            'password' => 'awal123',
            'status' => 'active',
        ])->assertStatus(201);

        $maya = User::find($create->json('user_id'));
        $this->assertTrue($maya->must_change_password);

        /* Login sebagai Bu Maya -> diarahkan ke /ubah-sandi dan diblokir akses dashboard */
        auth()->logout();
        $this->postJson('/api/auth/login', [
            'identifier' => 'maya',
            'password' => 'awal123',
        ])->assertStatus(200)->assertJsonPath('redirect', '/ubah-sandi');

        $this->get('/dashboard-guru')->assertRedirect('/ubah-sandi');

        /* Ubah sandi wajib */
        $this->postJson('/api/auth/change-password', [
            'current' => 'awal123',
            'baru' => 'baru1234',
            'konfirmasi' => 'baru1234',
        ])->assertStatus(200)->assertJsonPath('redirect', '/dashboard-guru');

        $this->assertFalse(User::find($maya->user_id)->must_change_password);
    }

    public function test_student_crud_photo_upload_and_delete_guard_with_student_reports(): void
    {
        Storage::fake('public');
        $admin = User::find(1);

        /* Tambah siswa baru dengan foto */
        $create = $this->actingAs($admin)->post('/api/students', [
            'full_name' => 'Dafa Nugraha',
            'student_number' => '1009',
            'class_name' => 'TK A',
            'birth_date' => '2020-05-10',
            'gender' => 'male',
            'status' => 'active',
            'photo' => $this->fakePng('dafa.png'),
        ], ['Accept' => 'application/json'])->assertStatus(201);

        $sid = $create->json('student_id');
        $student = Student::findOrFail($sid);
        $this->assertStringStartsWith('/storage/students/', $student->photo_url);

        /* Buat 1 student_report untuk Dafa (tanpa dev/att/portfolio) -> hapus HARUS ditolak! */
        StudentReport::create([
            'student_id' => $sid,
            'teacher_id' => 2,
            'class_name' => 'TK A',
            'semester' => StudentReportController::currentSemester(),
            'status' => 'draft',
            'scores' => ['Bahasa' => 8],
            'snapshot' => [],
        ]);

        $this->actingAs($admin)
            ->deleteJson('/api/students/' . $sid)
            ->assertStatus(422);

        /* Hapus student_report, kini siswa dapat dihapus dan foto ikut terhapus */
        StudentReport::where('student_id', $sid)->delete();
        $photoRel = substr($student->photo_url, strlen('/storage/'));
        Storage::disk('public')->assertExists($photoRel);

        $this->actingAs($admin)
            ->deleteJson('/api/students/' . $sid)
            ->assertStatus(200);

        $this->assertNull(Student::find($sid));
        Storage::disk('public')->assertMissing($photoRel);
    }

    public function test_teacher_attendance_development_and_strict_principal_verification(): void
    {
        $guru = User::find(2);
        $kepsek = User::find(4);

        /* Guru belum pilih kelas -> redirect ke /dashboard-guru saat akses /absensi */
        $this->actingAs($guru)->get('/absensi')->assertRedirect('/dashboard-guru');

        /* Pilih kelas TK A */
        $this->actingAs($guru)
            ->postJson('/api/auth/teacher-class', ['teacher_class' => 'TK A'])
            ->assertStatus(200);
        $guru->refresh();

        /* Batch Roll-Call upsert (P-SPEC 4.2) */
        $today = now()->toDateString();
        $this->actingAs($guru)->postJson('/api/attendance/batch', [
            'attendance_date' => $today,
            'items' => [
                ['student_id' => 1, 'attendance_status' => 'present', 'notes' => ''],
                ['student_id' => 2, 'attendance_status' => 'excused', 'notes' => 'Izin keluarga'],
            ],
        ])->assertStatus(200);

        /* Input perkembangan baru -> status pending */
        $devRes = $this->actingAs($guru)->postJson('/api/development', [
            'student_id' => 1,
            'record_date' => $today,
            'development_aspect' => 'Kognitif',
            'assessment' => 'Mampu membilang benda 1 sampai 10 secara mandiri.',
        ])->assertStatus(201);
        $devId = $devRes->json('development_id');

        /* Kepsek meminta revisi tanpa catatan -> ditolak */
        $this->actingAs($kepsek)->postJson("/api/development/{$devId}/verify", [
            'decision' => 'revision',
            'revision_note' => '',
        ])->assertStatus(422);

        /* Kepsek meminta revisi dengan catatan -> berhasil */
        $this->actingAs($kepsek)->postJson("/api/development/{$devId}/verify", [
            'decision' => 'revision',
            'revision_note' => 'Mohon tambahkan konteks media belajar.',
        ])->assertStatus(200);

        /* Verifikasi ulang item yang bukan pending -> ditolak ketat (Keputusan A4) */
        $this->actingAs($kepsek)->postJson("/api/development/{$devId}/verify", [
            'decision' => 'approved',
        ])->assertStatus(422);

        /* Guru memperbaiki catatan -> status otomatis kembali pending */
        $this->actingAs($guru)->putJson("/api/development/{$devId}", [
            'student_id' => 1,
            'record_date' => $today,
            'development_aspect' => 'Kognitif',
            'assessment' => 'Mampu membilang balok kayu 1 sampai 10 secara mandiri.',
        ])->assertStatus(200);
        $this->assertSame('pending', Development::find($devId)->verification_status);

        /* Kepsek kini menyetujui */
        $this->actingAs($kepsek)->postJson("/api/development/{$devId}/verify", [
            'decision' => 'approved',
        ])->assertStatus(200);
        $this->assertSame('approved', Development::find($devId)->verification_status);
    }

    public function test_portfolio_upload_xor_verification_and_two_way_discussion(): void
    {
        Storage::fake('public');
        $guru = User::find(2);
        $guru->update(['teacher_class' => 'TK A']);
        $ortu = User::find(3);
        $kepsek = User::find(4);

        /* File non-gambar ditolak (Keputusan A3: khusus gambar maks 5 MB) */
        $this->actingAs($guru)->post('/api/portfolios', [
            'activity_id' => 1,
            'title' => 'PDF Tidak Valid',
            'description' => 'Seharusnya ditolak',
            'target' => 'student',
            'student_id' => 1,
            'file' => UploadedFile::fake()->create('dokumen.pdf', 100, 'application/pdf'),
        ], ['Accept' => 'application/json'])->assertStatus(422);

        /* Upload gambar valid untuk Aisyah (student_id=1) */
        $res = $this->actingAs($guru)->post('/api/portfolios', [
            'activity_id' => 1,
            'title' => 'Lukisan Bunga Matahari',
            'description' => 'Aisyah memadukan warna kuning dan hijau.',
            'target' => 'student',
            'student_id' => 1,
            'file' => $this->fakePng('bunga.png'),
        ], ['Accept' => 'application/json'])->assertStatus(201);

        $pid = $res->json('portfolio_id');
        $por = Portfolio::findOrFail($pid);
        $this->assertSame('pending', $por->verification_status);
        $this->assertNull($por->class_name);
        $this->assertStringStartsWith('/storage/portfolios/', $por->file_path);

        /* Orang Tua tidak boleh berkomentar saat karya masih pending */
        $this->actingAs($ortu)->postJson("/api/portfolios/{$pid}/comments", [
            'body' => 'Belum diverifikasi',
        ])->assertStatus(403);

        /* Kepala Sekolah menyetujui karya */
        $this->actingAs($kepsek)->postJson("/api/portfolios/{$pid}/verify", [
            'decision' => 'approved',
        ])->assertStatus(200);

        /* Diskusi 2 Arah (P-SPEC 5.6): Orang Tua memulai diskusi PERTAMA saat 0 komentar */
        $c1 = $this->actingAs($ortu)->postJson("/api/portfolios/{$pid}/comments", [
            'body' => 'MasyaAllah bagus sekali lukisan Aisyah!',
        ])->assertStatus(201);
        $rootId = $c1->json('comment_id');

        /* Guru membalas komentar Orang Tua */
        $c2 = $this->actingAs($guru)->postJson("/api/portfolios/{$pid}/comments", [
            'body' => 'Terima kasih Ibu Sari, Aisyah sangat antusias hari ini.',
            'parent_id' => $rootId,
            'reply_to_name' => 'Ibu Sari Dewi',
        ])->assertStatus(201);

        /* Orang Tua membalas balik pesan Guru (tetap terjaga ke root thread) */
        $c3 = $this->actingAs($ortu)->postJson("/api/portfolios/{$pid}/comments", [
            'body' => 'Terima kasih banyak Bu Rina atas bimbingannya!',
            'parent_id' => $c2->json('comment_id'),
            'reply_to_name' => 'Bu Rina Wulandari',
        ])->assertStatus(201);

        $this->assertSame($rootId, Comment::find($c3->json('comment_id'))->parent_id);

        /* Kepala Sekolah tidak memiliki akses mengirim komentar */
        $this->actingAs($kepsek)->postJson("/api/portfolios/{$pid}/comments", [
            'body' => 'Kepsek tidak boleh komentar',
        ])->assertStatus(403);

        /* Hapus portofolio -> file fisik dan seluruh komentar ikut terhapus */
        $rel = substr($por->file_path, strlen('/storage/'));
        $this->actingAs($guru)->deleteJson("/api/portfolios/{$pid}")->assertStatus(200);
        Storage::disk('public')->assertMissing($rel);
        $this->assertSame(0, Comment::where('portfolio_id', $pid)->count());
    }

    public function test_semester_report_workflow_and_parent_data_isolation(): void
    {
        $guru = User::find(2);
        $guru->update(['teacher_class' => 'TK A']);
        $ortu = User::find(3);
        $kepsek = User::find(4);
        $semester = StudentReportController::currentSemester();

        $scores = [
            'Agama & Moral' => 8,
            'Kognitif' => 9,
            'Bahasa' => 9,
            'Motorik Kasar' => 8,
            'Motorik Halus' => 8,
            'Sosial-Emosional' => 9,
            'Seni' => 10,
        ];

        /* Simpan draft Aisyah (student_id=1), Bima (student_id=2) belum diisi */
        $r1 = $this->actingAs($guru)->postJson('/api/reports/draft', [
            'student_id' => 1,
            'semester' => $semester,
            'scores' => $scores,
        ])->assertStatus(200);
        $rep1Id = $r1->json('report_id');

        /* Ajukan kelas -> HARUS gagal karena Bima belum punya draft */
        $this->actingAs($guru)->postJson('/api/reports/submit-class', [
            'semester' => $semester,
        ])->assertStatus(422);

        /* Simpan draft Bima (student_id=2) -> kini ajukan kelas berhasil */
        $this->actingAs($guru)->postJson('/api/reports/draft', [
            'student_id' => 2,
            'semester' => $semester,
            'scores' => $scores,
        ])->assertStatus(200);

        $this->actingAs($guru)->postJson('/api/reports/submit-class', [
            'semester' => $semester,
        ])->assertStatus(200)->assertJsonPath('submitted_count', 2);

        /* Orang Tua belum melihat rapor sebelum disetujui Kepsek */
        $bootBefore = $this->actingAs($ortu)->getJson('/api/bootstrap')->assertStatus(200)->json();
        $this->assertCount(0, $bootBefore['student_reports']);

        /* Isolasi data Orang Tua: tidak melihat development pending (id=2) maupun data Bima (student_id=2) */
        $devIds = collect($bootBefore['development'])->pluck('development_id')->all();
        $this->assertEquals([1], $devIds);
        $this->assertArrayNotHasKey('password_hash', $bootBefore['users'][0]);
        $this->assertArrayNotHasKey('email', $bootBefore['users'][0]);

        /* Kepsek menyetujui rapor Aisyah */
        $this->actingAs($kepsek)->postJson("/api/reports/{$rep1Id}/verify", [
            'decision' => 'approved',
        ])->assertStatus(200);

        /* Kini Orang Tua melihat rapor Aisyah yang sudah disetujui */
        $bootAfter = $this->actingAs($ortu)->getJson('/api/bootstrap')->assertStatus(200)->json();
        $this->assertCount(1, $bootAfter['student_reports']);
        $this->assertSame($rep1Id, $bootAfter['student_reports'][0]['report_id']);
    }

    public function test_all_18_pages_render_cleanly_for_authorized_roles(): void
    {
        $admin = User::find(1);
        $guru = User::find(2);
        $guru->update(['teacher_class' => 'TK A']);
        $ortu = User::find(3);
        $kepsek = User::find(4);

        /* Publik (3 halaman) */
        $this->get('/')->assertStatus(200);
        $this->get('/login')->assertStatus(200);
        $this->get('/daftar')->assertStatus(200);

        /* Admin (4 halaman) */
        foreach (['/dashboard-admin', '/kelola-akun', '/data-siswa', '/ubah-sandi'] as $url) {
            $this->actingAs($admin)->get($url)->assertStatus(200)->assertSee('__DIGIT_BOOTSTRAP__');
        }

        /* Guru (7 halaman) */
        foreach (['/dashboard-guru', '/data-siswa', '/absensi', '/perkembangan', '/kegiatan', '/portofolio', '/laporan-guru'] as $url) {
            $this->actingAs($guru)->get($url)->assertStatus(200)->assertSee('__DIGIT_BOOTSTRAP__');
        }

        /* Orang Tua (5 halaman) */
        foreach (['/dashboard-ortu', '/absensi', '/perkembangan', '/portofolio', '/laporan-ortu'] as $url) {
            $this->actingAs($ortu)->get($url)->assertStatus(200)->assertSee('__DIGIT_BOOTSTRAP__');
        }

        /* Kepala Sekolah (7 halaman) */
        foreach (['/dashboard-kepsek', '/data-siswa', '/absensi', '/perkembangan', '/kegiatan', '/portofolio', '/verifikasi-laporan', '/laporan'] as $url) {
            $this->actingAs($kepsek)->get($url)->assertStatus(200)->assertSee('__DIGIT_BOOTSTRAP__');
        }

        /* Role isolation: Orang Tua tidak boleh membuka /kelola-akun atau /laporan */
        $this->actingAs($ortu)->get('/kelola-akun')->assertRedirect('/dashboard-ortu');
        $this->actingAs($ortu)->get('/laporan')->assertRedirect('/dashboard-ortu');
    }
}
