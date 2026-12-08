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
        'read_at',
        'is_spam',
        'spam_reason',
    ];

    protected function casts(): array
    {
        return [
            'read_at' => 'datetime',
            'is_spam' => 'boolean',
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

    // messages that aren't spam
    public function scopeInbox(Builder $query): void
    {
        $query->where('is_spam', false);
    }

    public function scopeSpam(Builder $query): void
    {
        $query->where('is_spam', true);
    }
}
