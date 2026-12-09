<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    protected $table = 'students';
    protected $primaryKey = 'student_id';

    protected $fillable = [
        'student_number',
        'full_name',
        'birth_date',
        'gender',
        'class_name',
        'status',
        'photo_url',
    ];

    protected function casts(): array
    {
        return [
            'birth_date' => 'date:Y-m-d',
        ];
    }

    public function guardians()
    {
        return $this->hasMany(StudentGuardian::class, 'student_id', 'student_id');
    }
}
