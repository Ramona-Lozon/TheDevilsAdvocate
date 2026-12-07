<?php

namespace Database\Seeders;

use App\Models\Media;
use Illuminate\Database\Seeder;

class MediaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * Every image in the media library. Blog posts and sections reference
     * these by name in BlogSeeder, so this seeder must run first.
     */
    public function run(): void
    {
        $images = [
            // Site banner: fixed at the top of every page by the layout, not chosen per blog post
            [
                'name' => 'london-street',
                'alt'  => 'London, Ontario street at night',
                'ext'  => ['original' => 'jpg', 'sizes' => 'webp'],
            ],
            // About page portrait
            [
                'name' => 'zoe',
                'alt'  => "Zoe Beecham, founder of The Devil's Advocate",
                'ext'  => ['original' => 'jpg', 'sizes' => 'jpg'],
            ],
            // ACORN blog post images
            [
                'name' => 'avi-lewis',
                'alt'  => 'Zoe and Avi Lewis at the ACORN Convention Gala',
                'ext'  => ['original' => 'jpg', 'sizes' => 'webp'],
            ],
            [
                'name' => 'protest',
                'alt'  => 'ACORN members marching through downtown Ottawa',
                'ext'  => ['original' => 'jpg', 'sizes' => 'webp'],
            ],
            [
                'name' => 'occupation',
                'alt'  => 'ACORN members occupying the Federal Housing Department office',
                'ext'  => ['original' => 'jpg', 'sizes' => 'webp'],
            ],
        ];

        foreach ($images as $image) {
            $name  = $image['name'];
            $sizes = $image['ext']['sizes'];

            Media::create([
                'name'          => $name,
                'alt'           => $image['alt'],
                'original_path' => "images/{$name}.{$image['ext']['original']}",
                'mobile_path'   => "images/{$name}-mobile.{$sizes}",
                'tablet_path'   => "images/{$name}-tablet.{$sizes}",
                'desktop_path'  => "images/{$name}-desktop.{$sizes}",
            ]);
        }

        // The logo is an SVG, which scales to any screen size, so it has one file and
        // no mobile/tablet/desktop versions. In views, fall back to original_path when
        // a size path is null: asset($media->desktop_path ?? $media->original_path)
        Media::create([
            'name'          => 'tda-logo',
            'alt'           => "The Devil's Advocate logo",
            'original_path' => 'images/TDALogo.svg',
        ]);
    }
}
