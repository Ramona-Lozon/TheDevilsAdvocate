<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use Illuminate\View\View;

class BlogController extends Controller
{
    public function index(): View
    {
        return view('blog.index', [
            'blogs' => Blog::published()
                ->with('heroImage')               // load each card's image in one query
                ->latest('published_at')
                ->get(),
        ]);
    }

    public function show(Blog $blog): View
    {
        abort_unless(Blog::published()->whereKey($blog->id)->exists(), 404); // drafts 404

        return view('blog.show', [
            'blog' => $blog->load('heroImage', 'sections.image', 'links'),
        ]);
    }
}
