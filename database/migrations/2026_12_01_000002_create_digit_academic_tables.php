<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        /* D3: development */
        Schema::create('development', function (Blueprint $table) {
            $table->id('development_id');
            $table->foreignId('student_id')->constrained('students', 'student_id')->restrictOnDelete();
            $table->foreignId('created_by')->constrained('users', 'user_id')->restrictOnDelete();
            $table->foreignId('verified_by')->nullable()->constrained('users', 'user_id')->nullOnDelete();
            $table->date('record_date');
            $table->string('development_aspect', 40);
            $table->text('assessment');
            $table->enum('verification_status', ['pending', 'approved', 'revision'])->default('pending');
            $table->text('revision_note')->nullable();
            $table->timestamps();

            $table->index(['student_id', 'verification_status']);
            $table->index('record_date');
        });

        /* D4: attendance */
        Schema::create('attendance', function (Blueprint $table) {
            $table->id('attendance_id');
            $table->foreignId('student_id')->constrained('students', 'student_id')->restrictOnDelete();
            $table->foreignId('recorded_by')->constrained('users', 'user_id')->restrictOnDelete();
            $table->date('attendance_date');
            $table->enum('attendance_status', ['present', 'excused', 'sick', 'absent']);
            $table->string('notes', 255)->default('');
            $table->timestamps();

            $table->unique(['student_id', 'attendance_date']);
            $table->index('attendance_date');
        });

        /* D5: activities */
        Schema::create('activities', function (Blueprint $table) {
            $table->id('activity_id');
            $table->foreignId('created_by')->constrained('users', 'user_id')->restrictOnDelete();
            $table->string('activity_name', 150);
            $table->date('activity_date');
            $table->text('description')->nullable();
            $table->string('class_name', 30)->default('');
            $table->timestamps();

            $table->index('activity_date');
        });

        /* D6: portfolios & comments */
        Schema::create('portfolios', function (Blueprint $table) {
            $table->id('portfolio_id');
            $table->foreignId('activity_id')->constrained('activities', 'activity_id')->restrictOnDelete();
            $table->foreignId('student_id')->nullable()->constrained('students', 'student_id')->restrictOnDelete();
            $table->string('class_name', 30)->nullable();
            $table->foreignId('uploaded_by')->constrained('users', 'user_id')->restrictOnDelete();
            $table->foreignId('verified_by')->nullable()->constrained('users', 'user_id')->nullOnDelete();
            $table->string('title', 150);
            $table->text('description')->nullable();
            $table->string('file_path', 255);
            $table->string('file_name', 180)->default('');
            $table->string('file_type', 60)->default('image/jpeg');
            $table->unsignedInteger('file_size')->default(0);
            $table->timestamp('uploaded_at')->useCurrent();
            $table->enum('verification_status', ['pending', 'approved', 'revision'])->default('pending');
            $table->text('revision_note')->nullable();
            $table->timestamps();

            $table->index(['verification_status', 'uploaded_at']);
            $table->index('class_name');
        });

        Schema::create('comments', function (Blueprint $table) {
            $table->id('comment_id');
            $table->foreignId('portfolio_id')->constrained('portfolios', 'portfolio_id')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users', 'user_id')->cascadeOnDelete();
            $table->foreignId('parent_id')->nullable()->constrained('comments', 'comment_id')->cascadeOnDelete();
            $table->string('reply_to_name', 120)->default('');
            $table->text('body');
            $table->timestamps();

            $table->index(['portfolio_id', 'created_at']);
        });

        /* D7: student_reports */
        Schema::create('student_reports', function (Blueprint $table) {
            $table->id('report_id');
            $table->foreignId('student_id')->constrained('students', 'student_id')->restrictOnDelete();
            $table->foreignId('teacher_id')->constrained('users', 'user_id')->restrictOnDelete();
            $table->foreignId('verified_by')->nullable()->constrained('users', 'user_id')->nullOnDelete();
            $table->string('class_name', 30);
            $table->string('semester', 40);
            $table->enum('status', ['draft', 'pending', 'approved', 'revision'])->default('draft');
            $table->json('scores');
            $table->json('snapshot');
            $table->text('revision_note')->nullable();
            $table->timestamp('submitted_at')->nullable();
            $table->timestamp('verified_at')->nullable();
            $table->timestamps();

            $table->unique(['student_id', 'semester']);
            $table->index(['status', 'class_name']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('student_reports');
        Schema::dropIfExists('comments');
        Schema::dropIfExists('portfolios');
        Schema::dropIfExists('activities');
        Schema::dropIfExists('attendance');
        Schema::dropIfExists('development');
    }
};
