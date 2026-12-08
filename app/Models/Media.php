<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $type
 * @property string $name
 * @property string $alt
 * @property string|null $caption
 * @property string $original_path
 * @property string|null $mobile_path
 * @property string|null $tablet_path
 * @property string|null $desktop_path
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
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
