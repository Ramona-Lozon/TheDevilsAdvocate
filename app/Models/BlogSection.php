<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $blog_id
 * @property int $position
 * @property string|null $heading
 * @property string $content
 * @property int|null $media_id
 * @property string|null $image_position
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read Blog $blog
 * @property-read Media|null $image
 */
class BlogSection extends Model
{
    protected $fillable = [
        'blog_id',
        'position',
        'heading',
        'content',
        'media_id',
        'image_position',
    ];

    /** @return BelongsTo<Blog, $this> */
    public function blog(): BelongsTo
    {
        return $this->belongsTo(Blog::class);
    }

    /** @return BelongsTo<Media, $this> */
    public function image(): BelongsTo
    {
        return $this->belongsTo(Media::class, 'media_id');
    }
}
