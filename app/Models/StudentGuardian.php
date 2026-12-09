<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StudentGuardian extends Model
{
    protected $table = 'student_guardians';
    public $incrementing = false;
    protected $primaryKey = null;

    protected $fillable = ['student_id', 'user_id', 'relationship'];

    protected function casts(): array
    {
        return [
            'student_id' => 'integer',
            'user_id' => 'integer',
        ];
    }
}
