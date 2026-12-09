<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Development extends Model
{
    protected $table = 'development';
    protected $primaryKey = 'development_id';

    protected $fillable = [
        'student_id',
        'created_by',
        'verified_by',
        'record_date',
        'development_aspect',
        'assessment',
        'verification_status',
        'revision_note',
    ];

    protected function casts(): array
    {
        return [
            'student_id' => 'integer',
            'created_by' => 'integer',
            'verified_by' => 'integer',
            'record_date' => 'date:Y-m-d',
        ];
    }
}
