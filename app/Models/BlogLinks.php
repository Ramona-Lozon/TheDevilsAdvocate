<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BlogLinks extends Model
{
    protected $table = 'blog_links';

    protected $fillable = [
        'blog_id',
        'label',
        'url',
        'position',
    ];

    public function blog(): BelongsTo
    {
        return $this->belongsTo(Blog::class);
    }
}
