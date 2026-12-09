<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StudentReport extends Model
{
    protected $table = 'student_reports';
    protected $primaryKey = 'report_id';

    protected $fillable = [
        'student_id',
        'teacher_id',
        'verified_by',
        'class_name',
        'semester',
        'status',
        'scores',
        'snapshot',
        'revision_note',
        'submitted_at',
        'verified_at',
    ];

    protected function casts(): array
    {
        return [
            'student_id' => 'integer',
            'teacher_id' => 'integer',
            'verified_by' => 'integer',
            'scores' => 'array',
            'snapshot' => 'array',
            'submitted_at' => 'datetime:Y-m-d H:i:s',
            'verified_at' => 'datetime:Y-m-d H:i:s',
        ];
    }
}
