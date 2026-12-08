<?php

namespace App\Http\Requests\Admin;

use App\Models\Blog;
use App\Services\BlogContentSanitizer;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

/**
 * Validates the CMS blog form, for both "New blog post" and "Edit".
 *
 * The form sends the post's own fields plus two lists:
 *   sections: [{ heading, content (HTML), media_id, image_position }, ...]
 *   links:    [{ label, url }, ...]
 * The order of each list is the order they appear on the page.
 */
class BlogRequest extends FormRequest
{
    /**
     * Tidy the input before the rules run.
     */
    protected function prepareForValidation(): void
    {
        // The URL slug: use the one typed in, or make one from the title.
        // "ACORN Convention & Spring!" becomes "acorn-convention-spring"
        $slug = $this->string('slug')->trim()->toString();
        $title = $this->string('title')->trim()->toString();

        $sanitizer = app(BlogContentSanitizer::class);
        $sections = $this->input('sections');

        $this->merge([
            'slug' => Str::slug($slug !== '' ? $slug : $title),
            // Clean each section's HTML now, so the rules check what will really be saved
            'sections' => is_array($sections)
                ? array_map(function (mixed $section) use ($sanitizer) {
                    if (is_array($section) && is_string($section['content'] ?? null)) {
                        $section['content'] = $sanitizer->clean($section['content']);
                    }

                    return $section;
                }, $sections)
                : $sections,
        ]);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $blog = $this->route('blog'); // null on "New blog post"

        return [
            'title' => ['required', 'string', 'max:200'],
            'slug' => [
                'required',
                'string',
                'max:200',
                'alpha_dash:ascii',
                // no two posts can share a URL (ignoring this post when editing it)
                Rule::unique('blogs', 'slug')->ignore($blog instanceof Blog ? $blog->id : null),
            ],
            'excerpt' => ['nullable', 'string', 'max:500'],
            'hero_media_id' => ['nullable', 'integer', 'exists:media,id'],
            'published_at' => ['nullable', 'date'],

            'sections' => ['required', 'array', 'min:1', 'max:50'],
            'sections.*.heading' => ['nullable', 'string', 'max:200'],
            'sections.*.content' => ['nullable', 'string', 'max:60000'],
            'sections.*.media_id' => ['nullable', 'integer', 'exists:media,id'],
            'sections.*.image_position' => ['nullable', Rule::in(['left', 'right', 'top'])],

            'links' => ['nullable', 'array', 'max:20'],
            'links.*.label' => ['required', 'string', 'max:100'],
            'links.*.url' => ['required', 'string', 'max:2048', 'url:http,https'],
        ];
    }

    /**
     * Extra checks that need more than one field at a time.
     *
     * @return array<int, callable(Validator): void>
     */
    public function after(): array
    {
        return [
            function (Validator $validator) {
                $sections = $this->input('sections');

                if (! is_array($sections)) {
                    return;
                }

                foreach ($sections as $index => $section) {
                    $hasText = is_array($section) && ($section['content'] ?? '') !== '';
                    $hasImage = is_array($section) && filled($section['media_id'] ?? null);

                    if (! $hasText && ! $hasImage) {
                        $validator->errors()->add(
                            "sections.{$index}.content",
                            'Write something in this section, add an image, or remove the section.',
                        );
                    }
                }
            },
        ];
    }

    /**
     * Friendlier messages for the nested fields.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'slug.unique' => 'Another post already uses this URL. Change the title or the URL.',
            'slug.alpha_dash' => 'The URL can only use letters, numbers and dashes.',
            'sections.required' => 'A post needs at least one section.',
            'links.*.label.required' => 'Give this link some button text.',
            'links.*.url.required' => 'Add the web address this link goes to.',
            'links.*.url.url' => 'Use a full web address starting with https://',
        ];
    }

    /**
     * The fields that go straight onto the blogs table.
     *
     * @return array{title: string, slug: string, excerpt: string|null, hero_media_id: int|null, published_at: string|null}
     */
    public function blogAttributes(): array
    {
        return [
            'title' => $this->string('title')->trim()->toString(),
            'slug' => $this->string('slug')->toString(),
            'excerpt' => $this->filled('excerpt') ? $this->string('excerpt')->trim()->toString() : null,
            'hero_media_id' => $this->filled('hero_media_id') ? $this->integer('hero_media_id') : null,
            'published_at' => $this->filled('published_at') ? $this->string('published_at')->toString() : null,
        ];
    }

    /**
     * The sections, in page order, ready to save.
     *
     * @return list<array{position: int, heading: string|null, content: string, media_id: int|null, image_position: string|null}>
     */
    public function sections(): array
    {
        /** @var array<int, array<string, mixed>> $sections */
        $sections = $this->validated('sections', []);

        $rows = [];

        foreach (array_values($sections) as $index => $section) {
            $heading = is_string($section['heading'] ?? null) ? trim($section['heading']) : '';
            $mediaId = is_numeric($section['media_id'] ?? null) ? (int) $section['media_id'] : null;
            $position = is_string($section['image_position'] ?? null) ? $section['image_position'] : null;

            $rows[] = [
                'position' => $index + 1,
                'heading' => $heading !== '' ? $heading : null,
                'content' => is_string($section['content'] ?? null) ? $section['content'] : '',
                'media_id' => $mediaId,
                // an image needs a position; no image means no position
                'image_position' => $mediaId === null ? null : ($position ?? 'right'),
            ];
        }

        return $rows;
    }

    /**
     * The link buttons, in page order, ready to save.
     *
     * @return list<array{position: int, label: string, url: string}>
     */
    public function links(): array
    {
        /** @var array<int, array<string, mixed>> $links */
        $links = $this->validated('links') ?? [];

        $rows = [];

        foreach (array_values($links) as $index => $link) {
            $rows[] = [
                'position' => $index + 1,
                'label' => is_string($link['label'] ?? null) ? trim($link['label']) : '',
                'url' => is_string($link['url'] ?? null) ? trim($link['url']) : '',
            ];
        }

        return $rows;
    }
}
