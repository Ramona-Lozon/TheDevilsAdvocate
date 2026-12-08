<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $title
 * @property string $slug
 * @property string|null $excerpt
 * @property int|null $hero_media_id
 * @property Carbon|null $published_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read Media|null $heroImage
 * @property-read Collection<int, BlogSection> $sections
 * @property-read Collection<int, BlogLinks> $links
 */
class Blog extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'excerpt',
        'hero_media_id',
        'published_at',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'published_at' => 'datetime',
        ];
    }

    /** @return BelongsTo<Media, $this> */
    public function heroImage(): BelongsTo
    {
        return $this->belongsTo(Media::class, 'hero_media_id');
    }

    /** @return HasMany<BlogSection, $this> */
    public function sections(): HasMany
    {
        return $this->hasMany(BlogSection::class)->orderBy('position');
    }

    /** @return HasMany<BlogLinks, $this> */
    public function links(): HasMany
    {
        return $this->hasMany(BlogLinks::class, 'blog_id')->orderBy('position');
    }

    /** @param Builder<Blog> $query */
    public function scopePublished(Builder $query): void
    {
        $query->whereNotNull('published_at')->where('published_at', '<=', now());
    }
}
