<?php

namespace Database\Seeders;

use App\Models\Activity;
use App\Models\Admin;
use App\Models\Attendance;
use App\Models\Development;
use App\Models\Role;
use App\Models\Student;
use App\Models\StudentGuardian;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $roles = [
            ['role_id' => 1, 'role_name' => 'Admin', 'description' => 'Mengelola akun dan data induk sekolah'],
            ['role_id' => 2, 'role_name' => 'Guru', 'description' => 'Mencatat perkembangan, absensi, kegiatan, dan portofolio'],
            ['role_id' => 3, 'role_name' => 'Orang Tua', 'description' => 'Memantau perkembangan anak'],
            ['role_id' => 4, 'role_name' => 'Kepala Sekolah', 'description' => 'Memverifikasi dan membuat laporan'],
        ];
        foreach ($roles as $r) {
            Role::updateOrCreate(['role_id' => $r['role_id']], $r);
        }

        $users = [
            ['user_id' => 1, 'role_id' => 1, 'full_name' => 'Budi Santoso', 'username' => 'budi.santoso', 'email' => 'budi.santoso@tk-telkom.local', 'password_hash' => Hash::make('admin123'), 'status' => 'active', 'must_change_password' => false, 'teacher_class' => ''],
            ['user_id' => 2, 'role_id' => 2, 'full_name' => 'Bu Rina Wulandari', 'username' => 'rina.wulandari', 'email' => 'rina.wulandari@tk-telkom.local', 'password_hash' => Hash::make('guru123'), 'status' => 'active', 'must_change_password' => false, 'teacher_class' => ''],
            ['user_id' => 3, 'role_id' => 3, 'full_name' => 'Ibu Sari Dewi', 'username' => 'sari.dewi', 'email' => 'sari.dewi@tk-telkom.local', 'password_hash' => Hash::make('ortu123'), 'status' => 'active', 'must_change_password' => false, 'teacher_class' => ''],
            ['user_id' => 4, 'role_id' => 4, 'full_name' => 'Ibu Hj. Maria Kusuma', 'username' => 'maria.kusuma', 'email' => 'maria.kusuma@tk-telkom.local', 'password_hash' => Hash::make('kepsek123'), 'status' => 'active', 'must_change_password' => false, 'teacher_class' => ''],
            ['user_id' => 5, 'role_id' => 2, 'full_name' => 'Pak Dani Setiawan', 'username' => 'dani.setiawan', 'email' => 'dani.setiawan@tk-telkom.local', 'password_hash' => Hash::make('guru2123'), 'status' => 'pending', 'must_change_password' => false, 'teacher_class' => ''],
        ];
        foreach ($users as $u) {
            User::updateOrCreate(['user_id' => $u['user_id']], $u);
        }

        Admin::updateOrCreate(
            ['user_id' => 1],
            ['nip' => '198504122010011001', 'position' => 'Administrator TK']
        );

        $students = [
            ['student_id' => 1, 'student_number' => '1001', 'full_name' => 'Aisyah Putri', 'birth_date' => '2020-03-14', 'gender' => 'female', 'class_name' => 'TK A', 'status' => 'active', 'photo_url' => ''],
            ['student_id' => 2, 'student_number' => '1002', 'full_name' => 'Bima Pratama', 'birth_date' => '2020-07-02', 'gender' => 'male', 'class_name' => 'TK A', 'status' => 'active', 'photo_url' => ''],
            ['student_id' => 3, 'student_number' => '1003', 'full_name' => 'Citra Lestari', 'birth_date' => '2019-11-21', 'gender' => 'female', 'class_name' => 'TK B', 'status' => 'active', 'photo_url' => ''],
        ];
        foreach ($students as $s) {
            Student::updateOrCreate(['student_id' => $s['student_id']], $s);
        }

        StudentGuardian::firstOrCreate(
            ['student_id' => 1, 'user_id' => 3],
            ['relationship' => 'mother']
        );

        $devs = [
            ['development_id' => 1, 'student_id' => 1, 'created_by' => 2, 'verified_by' => 4, 'record_date' => '2026-10-20', 'development_aspect' => 'Bahasa', 'assessment' => 'Mulai mengenal huruf vokal dan dapat menyebutkan nama benda di sekitar.', 'verification_status' => 'approved', 'revision_note' => ''],
            ['development_id' => 2, 'student_id' => 1, 'created_by' => 2, 'verified_by' => null, 'record_date' => '2026-10-27', 'development_aspect' => 'Motorik Halus', 'assessment' => 'Dapat menggunting mengikuti garis lurus dengan rapi.', 'verification_status' => 'pending', 'revision_note' => ''],
            ['development_id' => 3, 'student_id' => 2, 'created_by' => 2, 'verified_by' => 4, 'record_date' => '2026-10-22', 'development_aspect' => 'Sosial-Emosional', 'assessment' => 'Mau berbagi mainan dengan teman.', 'verification_status' => 'approved', 'revision_note' => ''],
        ];
        foreach ($devs as $d) {
            Development::updateOrCreate(['development_id' => $d['development_id']], $d);
        }

        $atts = [
            ['attendance_id' => 1, 'student_id' => 1, 'recorded_by' => 2, 'attendance_date' => '2026-10-26', 'attendance_status' => 'present', 'notes' => ''],
            ['attendance_id' => 2, 'student_id' => 1, 'recorded_by' => 2, 'attendance_date' => '2026-10-27', 'attendance_status' => 'sick', 'notes' => 'Demam'],
            ['attendance_id' => 3, 'student_id' => 2, 'recorded_by' => 2, 'attendance_date' => '2026-10-26', 'attendance_status' => 'present', 'notes' => ''],
        ];
        foreach ($atts as $a) {
            Attendance::updateOrCreate(['attendance_id' => $a['attendance_id']], $a);
        }

        $acts = [
            ['activity_id' => 1, 'created_by' => 2, 'activity_name' => 'Mewarnai bersama', 'activity_date' => '2026-10-21', 'description' => 'Kegiatan mewarnai gambar hewan untuk melatih motorik halus.', 'class_name' => 'TK A'],
            ['activity_id' => 2, 'created_by' => 2, 'activity_name' => 'Hari Kartini', 'activity_date' => '2026-10-28', 'description' => 'Peringatan Hari Kartini dengan pakaian adat.', 'class_name' => 'TK A'],
        ];
        foreach ($acts as $act) {
            Activity::updateOrCreate(['activity_id' => $act['activity_id']], $act);
        }
    }
}
