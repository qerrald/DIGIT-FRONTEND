<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Attendance extends Model
{
    protected $table = 'attendance';
    protected $primaryKey = 'attendance_id';

    protected $fillable = [
        'student_id',
        'recorded_by',
        'attendance_date',
        'attendance_status',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'student_id' => 'integer',
            'recorded_by' => 'integer',
            'attendance_date' => 'date:Y-m-d',
        ];
    }
}
