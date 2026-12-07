<?php

namespace Database\Seeders;

use App\Models\Blog;
use Illuminate\Database\Seeder;

class BlogLinksSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * Requires BlogSeeder to have run first (posts are looked up by slug).
     */
    public function run(): void
    {
        $links = [
            'acorn-national-convention-and-spring-wrap-up' => [
                ['label' => "ACORN's National housing campaign", 'url' => 'https://acorncanada.org/news/protect-our-homes/'],
                ['label' => 'Join ACORN',                        'url' => 'https://acorncanada.org/join-us/'],
            ],
        ];

        foreach ($links as $slug => $postLinks) {
            $blog = Blog::where('slug', $slug)->firstOrFail();

            foreach ($postLinks as $index => $link) {
                $blog->links()->create($link + ['position' => $index + 1]);
            }
        }
    }
}
