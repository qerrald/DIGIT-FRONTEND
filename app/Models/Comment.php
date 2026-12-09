<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Comment extends Model
{
    protected $table = 'comments';
    protected $primaryKey = 'comment_id';

    protected $fillable = [
        'portfolio_id',
        'user_id',
        'parent_id',
        'reply_to_name',
        'body',
    ];

    protected function casts(): array
    {
        return [
            'portfolio_id' => 'integer',
            'user_id' => 'integer',
            'parent_id' => 'integer',
            'created_at' => 'datetime:Y-m-d H:i:s',
            'updated_at' => 'datetime:Y-m-d H:i:s',
        ];
    }
}
