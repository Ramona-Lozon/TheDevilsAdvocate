<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Contacts extends Model
{
    protected $table = 'contacts';

    protected $fillable = [
        'name',
        'email',
        'msg',
    ];

    protected function casts(): array
    {
        return [
            'read_at' => 'datetime',
        ];
    }

    public function replies(): HasMany
    {
        return $this->hasMany(ContactReply::class, 'contact_id')->oldest();
    }

    public function scopeUnread(Builder $query): void
    {
        $query->whereNull('read_at');
    }
}
