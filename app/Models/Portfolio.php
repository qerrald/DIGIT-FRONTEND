<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Portfolio extends Model
{
    protected $table = 'portfolios';
    protected $primaryKey = 'portfolio_id';

    protected $fillable = [
        'activity_id',
        'student_id',
        'class_name',
        'uploaded_by',
        'verified_by',
        'title',
        'description',
        'file_path',
        'file_name',
        'file_type',
        'file_size',
        'uploaded_at',
        'verification_status',
        'revision_note',
    ];

    protected function casts(): array
    {
        return [
            'activity_id' => 'integer',
            'student_id' => 'integer',
            'uploaded_by' => 'integer',
            'verified_by' => 'integer',
            'file_size' => 'integer',
            'uploaded_at' => 'datetime:Y-m-d H:i:s',
        ];
    }

    public function comments()
    {
        return $this->hasMany(Comment::class, 'portfolio_id', 'portfolio_id');
    }
}
