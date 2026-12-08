<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use App\Models\Contacts;
use App\Models\Media;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * GET /admin
     * The CMS home page: site totals, the most recent blog posts and contact form messages.
     */
    public function index(): Response
    {
        $publishedCount = Blog::published()->count();

        return Inertia::render('Dashboard', [
            'stats' => [
                'published' => $publishedCount,
                // drafts (no date yet) and posts scheduled for a future date
                'unpublished' => Blog::count() - $publishedCount,
                'media' => Media::count(),
                'unreadMessages' => Contacts::inbox()->unread()->count(), // spam isn't counted
            ],

            // the 5 most recently created posts, drafts included, so Zoe can jump back into one
            'latestBlogs' => Blog::with('heroImage')
                ->latest()
                ->take(5)
                ->get()
                ->map(fn (Blog $blog) => [
                    'id' => $blog->id,
                    'title' => $blog->title,
                    'slug' => $blog->slug,
                    'published_at' => $blog->published_at,
                    'is_published' => $blog->published_at?->isPast() ?? false,
                    'thumbnail' => $blog->heroImage
                        ? '/'.($blog->heroImage->mobile_path ?? $blog->heroImage->original_path)
                        : null,
                ]),

            // the 5 newest contact form messages, read or not (spam stays in the Spam folder)
            'latestContacts' => Contacts::inbox()->latest()
                ->take(5)
                ->get()
                ->map(fn (Contacts $contact) => [
                    'id' => $contact->id,
                    'name' => $contact->name,
                    'preview' => Str::limit($contact->msg, 80),
                    'is_read' => $contact->read_at !== null,
                    'created_at' => $contact->created_at,
                ]),
        ]);
    }
}
