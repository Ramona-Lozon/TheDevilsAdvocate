<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $name
 * @property string $email
 * @property string $msg
 * @property bool $is_spam
 * @property string|null $spam_reason
 * @property Carbon|null $read_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read Collection<int, ContactReply> $replies
 * @property-read int|null $replies_count
 */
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

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'read_at' => 'datetime',
            'is_spam' => 'boolean',
        ];
    }

    /** @return HasMany<ContactReply, $this> */
    public function replies(): HasMany
    {
        return $this->hasMany(ContactReply::class, 'contact_id')->oldest();
    }

    /** @param Builder<Contacts> $query */
    public function scopeUnread(Builder $query): void
    {
        $query->whereNull('read_at');
    }

    /**
     * Messages that aren't spam.
     *
     * @param  Builder<Contacts>  $query
     */
    public function scopeInbox(Builder $query): void
    {
        $query->where('is_spam', false);
    }

    /** @param Builder<Contacts> $query */
    public function scopeSpam(Builder $query): void
    {
        $query->where('is_spam', true);
    }
}
