<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Activity extends Model
{
    protected $table = 'activities';
    protected $primaryKey = 'activity_id';

    protected $fillable = [
        'created_by',
        'activity_name',
        'activity_date',
        'description',
        'class_name',
    ];

    protected function casts(): array
    {
        return [
            'created_by' => 'integer',
            'activity_date' => 'date:Y-m-d',
        ];
    }
}
