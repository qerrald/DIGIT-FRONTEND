<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;

class User extends Authenticatable
{
    protected $table = 'users';
    protected $primaryKey = 'user_id';

    protected $fillable = [
        'role_id',
        'full_name',
        'username',
        'email',
        'password_hash',
        'status',
        'must_change_password',
        'teacher_class',
        'failed_attempts',
        'locked_until',
    ];

    protected $hidden = [
        'password_hash',
    ];

    protected function casts(): array
    {
        return [
            'role_id' => 'integer',
            'must_change_password' => 'boolean',
            'failed_attempts' => 'integer',
            'locked_until' => 'datetime:Y-m-d H:i:s',
        ];
    }

    public function getAuthPasswordName(): string
    {
        return 'password_hash';
    }

    public function getAuthPassword(): string
    {
        return $this->password_hash;
    }

    public function role()
    {
        return $this->belongsTo(Role::class, 'role_id', 'role_id');
    }

    public function adminProfile()
    {
        return $this->hasOne(Admin::class, 'user_id', 'user_id');
    }

    public function guardianships()
    {
        return $this->hasMany(StudentGuardian::class, 'user_id', 'user_id');
    }

    public function isLocked(): bool
    {
        return $this->locked_until !== null && now()->lt($this->locked_until);
    }
}
