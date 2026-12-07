<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Media extends Model
{
    protected $table = 'media';

    protected $fillable = [
        'type',
        'name',
        'alt',
        'caption',
        'original_path',
        'mobile_path',
        'tablet_path',
        'desktop_path',
    ];
}
