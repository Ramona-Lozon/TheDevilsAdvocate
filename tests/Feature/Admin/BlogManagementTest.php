<?php

use App\Models\Blog;
use App\Models\Media;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

function makeMedia(string $name = 'protest'): Media
{
    return Media::create([
        'name' => $name,
        'alt' => "Photo: {$name}",
        'original_path' => "images/{$name}.jpg",
    ]);
}

/**
 * A valid form submission, with any fields overridden.
 *
 * @param  array<string, mixed>  $overrides
 * @return array<string, mixed>
 */
function blogPayload(array $overrides = []): array
{
    return array_merge([
        'title' => 'Spring Wrap Up',
        'slug' => '',
        'excerpt' => 'A short summary.',
        'hero_media_id' => null,
        'published_at' => '2026-06-15',
        'sections' => [
            ['heading' => 'Intro', 'content' => '<p>Hello <strong>London</strong></p>', 'media_id' => null, 'image_position' => null],
        ],
        'links' => [
            ['label' => 'ACORN', 'url' => 'https://acorncanada.org'],
        ],
    ], $overrides);
}

beforeEach(function () {
    // these tests check the data and pages, not the built CSS/JS files
    $this->withoutVite();
    $this->actingAs(User::factory()->create());
});

test('guests cannot reach the blog editor', function () {
    auth()->logout();

    $this->get(route('admin.blogs.create'))->assertRedirect(route('login'));
    $this->post(route('admin.blogs.store'), blogPayload())->assertRedirect(route('login'));
    expect(Blog::count())->toBe(0);
});

test('the blog list has a new post button and the create page loads', function () {
    $this->get(route('admin.blogs.index'))->assertOk();

    makeMedia();

    $this->get(route('admin.blogs.create'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/blogs/Create')
            ->has('media', 1));
});

test('a post can be created with sections and links', function () {
    $image = makeMedia();

    $response = $this->post(route('admin.blogs.store'), blogPayload([
        'hero_media_id' => $image->id,
        'sections' => [
            ['heading' => 'Intro', 'content' => '<p>First</p>', 'media_id' => null, 'image_position' => null],
            ['heading' => '', 'content' => '<p>Second</p>', 'media_id' => $image->id, 'image_position' => 'left'],
            ['heading' => null, 'content' => '<p></p>', 'media_id' => $image->id, 'image_position' => null],
        ],
    ]));

    $blog = Blog::with('sections', 'links')->sole();

    $response->assertRedirect(route('admin.blogs.edit', $blog));
    expect($blog->slug)->toBe('spring-wrap-up') // made from the title
        ->and($blog->hero_media_id)->toBe($image->id)
        ->and($blog->sections->pluck('position')->all())->toBe([1, 2, 3])
        ->and($blog->sections[1]->heading)->toBeNull()
        ->and($blog->sections[1]->image_position)->toBe('left')
        ->and($blog->sections[2]->content)->toBe('') // image-only section
        ->and($blog->sections[2]->image_position)->toBe('right') // default position
        ->and($blog->links->sole()->url)->toBe('https://acorncanada.org');
});

test('dangerous html is removed from section content', function () {
    $this->post(route('admin.blogs.store'), blogPayload([
        'sections' => [[
            'heading' => null,
            'content' => '<p onclick="steal()">Hi <script>alert(1)</script><a href="javascript:alert(1)">bad</a> '
                .'<a href="https://example.com">good</a><img src=x onerror=alert(1)></p>',
            'media_id' => null,
            'image_position' => null,
        ]],
    ]))->assertSessionHasNoErrors();

    $content = Blog::sole()->sections()->sole()->content;

    expect($content)
        ->not->toContain('<script')
        ->not->toContain('onclick')
        ->not->toContain('javascript:')
        ->not->toContain('<img')
        ->toContain('<a href="https://example.com" target="_blank" rel="noopener noreferrer">good</a>');
});

test('a section needs text or an image', function () {
    $this->post(route('admin.blogs.store'), blogPayload([
        'sections' => [['heading' => 'Empty', 'content' => '<p> </p>', 'media_id' => null, 'image_position' => null]],
    ]))->assertSessionHasErrors('sections.0.content');

    expect(Blog::count())->toBe(0);
});

test('slugs must be unique and links must be web addresses', function () {
    Blog::create(['title' => 'Taken', 'slug' => 'spring-wrap-up']);

    $this->post(route('admin.blogs.store'), blogPayload([
        'links' => [['label' => 'Bad', 'url' => 'javascript:alert(1)']],
    ]))->assertSessionHasErrors(['slug', 'links.0.url']);
});

test('a post can be edited, reordered and saved as a draft', function () {
    $this->post(route('admin.blogs.store'), blogPayload([
        'sections' => [
            ['heading' => 'One', 'content' => '<p>1</p>', 'media_id' => null, 'image_position' => null],
            ['heading' => 'Two', 'content' => '<p>2</p>', 'media_id' => null, 'image_position' => null],
        ],
    ]));
    $blog = Blog::sole();

    $this->get(route('admin.blogs.edit', $blog))
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/blogs/Edit')
            ->where('blog.status', 'published')
            ->has('blog.sections', 2));

    $this->put(route('admin.blogs.update', $blog), blogPayload([
        'title' => 'Renamed',
        'slug' => 'spring-wrap-up', // keeping its own slug is allowed
        'published_at' => null,
        'sections' => [
            ['heading' => 'Two', 'content' => '<p>2</p>', 'media_id' => null, 'image_position' => null],
            ['heading' => 'One', 'content' => '<p>1</p>', 'media_id' => null, 'image_position' => null],
        ],
        'links' => [],
    ]))->assertRedirect(route('admin.blogs.edit', $blog))->assertSessionHasNoErrors();

    $blog->refresh()->load('sections', 'links');

    expect($blog->title)->toBe('Renamed')
        ->and($blog->published_at)->toBeNull()
        ->and($blog->sections->pluck('heading')->all())->toBe(['Two', 'One'])
        ->and($blog->links)->toBeEmpty();

    // drafts aren't on the public site
    $this->get(route('blog.show', $blog))->assertNotFound();
});

test('a post can be deleted along with its sections and links', function () {
    $this->post(route('admin.blogs.store'), blogPayload());
    $blog = Blog::sole();

    $this->delete(route('admin.blogs.destroy', $blog))->assertRedirect(route('admin.blogs.index'));

    $this->assertDatabaseCount('blogs', 0);
    $this->assertDatabaseCount('blog_sections', 0);
    $this->assertDatabaseCount('blog_links', 0);
});

test('the public page shows the formatted content', function () {
    $this->post(route('admin.blogs.store'), blogPayload());

    $this->get(route('blog.show', 'spring-wrap-up'))
        ->assertOk()
        ->assertSee('<p>Hello <strong>London</strong></p>', escape: false);
});

test('old plain-text sections are converted to html once', function () {
    $blog = Blog::create(['title' => 'Old', 'slug' => 'old']);
    $plain = $blog->sections()->create(['position' => 1, 'content' => "Fish & chips\nline two\n\nSecond <para>"]);
    $html = $blog->sections()->create(['position' => 2, 'content' => '<p>Already <em>html</em></p>']);

    $migration = require database_path('migrations/2026_12_08_120000_convert_blog_section_content_to_html.php');
    $migration->up();
    $migration->up(); // running again changes nothing

    expect($plain->refresh()->content)->toBe('<p>Fish &amp; chips<br>'."\n".'line two</p><p>Second &lt;para&gt;</p>')
        ->and($html->refresh()->content)->toBe('<p>Already <em>html</em></p>');
});
