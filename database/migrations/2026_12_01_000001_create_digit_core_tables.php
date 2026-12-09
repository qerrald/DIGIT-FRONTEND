<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        /* D1: roles, users, admins */
        Schema::create('roles', function (Blueprint $table) {
            $table->unsignedTinyInteger('role_id')->primary();
            $table->string('role_name', 50);
            $table->string('description', 255)->default('');
        });

        Schema::create('users', function (Blueprint $table) {
            $table->id('user_id');
            $table->unsignedTinyInteger('role_id');
            $table->string('full_name', 120);
            $table->string('username', 60)->unique();
            $table->string('email', 120)->unique();
            $table->string('password_hash', 255);
            $table->enum('status', ['pending', 'active', 'inactive', 'rejected'])->default('pending');
            $table->boolean('must_change_password')->default(false);
            $table->string('teacher_class', 30)->default('');
            $table->unsignedTinyInteger('failed_attempts')->default(0);
            $table->timestamp('locked_until')->nullable();
            $table->timestamps();

            $table->foreign('role_id')->references('role_id')->on('roles')->restrictOnDelete();
            $table->index(['role_id', 'status']);
        });

        Schema::create('admins', function (Blueprint $table) {
            $table->id('admin_id');
            $table->foreignId('user_id')->unique()->constrained('users', 'user_id')->cascadeOnDelete();
            $table->string('nip', 50)->default('-');
            $table->string('position', 100)->default('Administrator TK');
            $table->timestamps();
        });

        /* D2: students, student_guardians */
        Schema::create('students', function (Blueprint $table) {
            $table->id('student_id');
            $table->string('student_number', 30)->unique();
            $table->string('full_name', 120);
            $table->date('birth_date');
            $table->enum('gender', ['male', 'female']);
            $table->string('class_name', 30);
            $table->enum('status', ['active', 'inactive'])->default('active');
            $table->string('photo_url', 255)->default('');
            $table->timestamps();

            $table->index(['class_name', 'status']);
        });

        Schema::create('student_guardians', function (Blueprint $table) {
            $table->foreignId('student_id')->constrained('students', 'student_id')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users', 'user_id')->cascadeOnDelete();
            $table->enum('relationship', ['father', 'mother', 'guardian'])->default('guardian');
            $table->timestamps();

            $table->primary(['student_id', 'user_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('student_guardians');
        Schema::dropIfExists('students');
        Schema::dropIfExists('admins');
        Schema::dropIfExists('users');
        Schema::dropIfExists('roles');
    }
};
