<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use App\Models\Media;
use Inertia\Inertia;
use Inertia\Response;

class BlogController extends Controller
{
    /**
     * GET /admin/blogs
     * List every blog post, newest first.
     */
    public function index(): Response
    {
        return Inertia::render('admin/blogs/Index', [
            'blogs' => Blog::orderByDesc('published_at')
                ->get(['id', 'title', 'slug', 'published_at']),
        ]);
    }

    /**
     * GET /admin/blogs/{blog}/edit
     * Laravel finds the Blog with the ID in the URL and passes it in as $blog.
     */
    public function edit(Blog $blog): Response
    {
        return Inertia::render('admin/blogs/Edit', [
            // the post with its sections (and each section's image) and its links
            'blog'  => $blog->load('heroImage', 'sections.image', 'links'),
            // every image in the library, so Zoe can pick one for a section
            'media' => Media::all(),
        ]);
    }
}
