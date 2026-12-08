<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $blog_id
 * @property string $label
 * @property string $url
 * @property int $position
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read Blog $blog
 */
class BlogLinks extends Model
{
    protected $table = 'blog_links';

    protected $fillable = [
        'blog_id',
        'label',
        'url',
        'position',
    ];

    /** @return BelongsTo<Blog, $this> */
    public function blog(): BelongsTo
    {
        return $this->belongsTo(Blog::class);
    }
}
