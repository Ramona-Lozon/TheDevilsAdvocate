<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\BlogRequest;
use App\Models\Blog;
use App\Models\BlogLinks;
use App\Models\BlogSection;
use App\Models\Media;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class BlogController extends Controller
{
    /**
     * GET /admin/blogs
     * Every blog post: drafts first, then newest first.
     */
    public function index(): Response
    {
        $blogs = Blog::query()
            ->orderByRaw('published_at is null desc')
            ->orderByDesc('published_at')
            ->get(['id', 'title', 'slug', 'published_at'])
            ->map(fn (Blog $blog) => [
                'id' => $blog->id,
                'title' => $blog->title,
                'slug' => $blog->slug,
                'published_at' => $blog->published_at?->toDateString(),
                'status' => $this->status($blog),
            ]);

        return Inertia::render('admin/blogs/Index', [
            'blogs' => $blogs,
        ]);
    }

    /**
     * GET /admin/blogs/create
     * The "New blog post" form.
     */
    public function create(): Response
    {
        return Inertia::render('admin/blogs/Create', [
            'media' => $this->mediaLibrary(),
        ]);
    }

    /**
     * POST /admin/blogs
     */
    public function store(BlogRequest $request): RedirectResponse
    {
        // A transaction means the post, its sections and its links are saved
        // together: if any part fails, none of it is saved.
        $blog = DB::transaction(function () use ($request) {
            $blog = Blog::create($request->blogAttributes());
            $this->saveSectionsAndLinks($blog, $request);

            return $blog;
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => "\"{$blog->title}\" was created."]);

        return to_route('admin.blogs.edit', $blog);
    }

    /**
     * GET /admin/blogs/{blog}/edit
     * Laravel finds the Blog with the ID in the URL and passes it in as $blog.
     */
    public function edit(Blog $blog): Response
    {
        $blog->load('sections', 'links');

        return Inertia::render('admin/blogs/Edit', [
            // shaped to match the form, so the page can drop it straight in
            'blog' => [
                'id' => $blog->id,
                'title' => $blog->title,
                'slug' => $blog->slug,
                'excerpt' => $blog->excerpt,
                'hero_media_id' => $blog->hero_media_id,
                'published_at' => $blog->published_at?->toDateString(),
                'status' => $this->status($blog),
                'sections' => $blog->sections->map(fn (BlogSection $section) => [
                    'heading' => $section->heading,
                    'content' => $section->content,
                    'media_id' => $section->media_id,
                    'image_position' => $section->image_position,
                ]),
                'links' => $blog->links->map(fn (BlogLinks $link) => [
                    'label' => $link->label,
                    'url' => $link->url,
                ]),
            ],
            // every image in the library, so Zoe can pick one
            'media' => $this->mediaLibrary(),
        ]);
    }

    /**
     * PUT /admin/blogs/{blog}
     */
    public function update(BlogRequest $request, Blog $blog): RedirectResponse
    {
        DB::transaction(function () use ($request, $blog) {
            $blog->update($request->blogAttributes());

            // The form always sends the full list of sections and links in
            // their new order, so the simplest correct save is: clear the old
            // ones and write the new ones.
            $blog->sections()->delete();
            $blog->links()->delete();
            $this->saveSectionsAndLinks($blog, $request);
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Changes saved.']);

        return to_route('admin.blogs.edit', $blog);
    }

    /**
     * DELETE /admin/blogs/{blog}
     * Its sections and links are deleted with it (cascadeOnDelete in the migrations).
     * Images stay in the media library.
     */
    public function destroy(Blog $blog): RedirectResponse
    {
        $blog->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => "\"{$blog->title}\" was deleted."]);

        return to_route('admin.blogs.index');
    }

    private function saveSectionsAndLinks(Blog $blog, BlogRequest $request): void
    {
        $blog->sections()->createMany($request->sections());
        $blog->links()->createMany($request->links());
    }

    /**
     * draft = no date, scheduled = date in the future, published = live on the site.
     */
    private function status(Blog $blog): string
    {
        return match (true) {
            $blog->published_at === null => 'draft',
            $blog->published_at->isFuture() => 'scheduled',
            default => 'published',
        };
    }

    /**
     * The images Zoe can choose from, sorted by name.
     *
     * @return Collection<int, Media>
     */
    private function mediaLibrary(): Collection
    {
        return Media::query()
            ->where('type', 'image')
            ->orderBy('name')
            ->get(['id', 'name', 'alt', 'original_path', 'mobile_path', 'desktop_path']);
    }
}
