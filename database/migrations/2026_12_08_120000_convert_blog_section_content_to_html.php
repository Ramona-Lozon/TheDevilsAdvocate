<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * Blog sections used to hold plain text. The CMS editor now saves HTML
     * (<p>, <strong>, <a>, lists...), and the public page prints it as HTML.
     * This wraps any old plain-text content in <p> tags so it still displays
     * the same. Rows that already hold HTML (start with "<") are left alone,
     * so running it on a database that's already converted changes nothing.
     */
    public function up(): void
    {
        DB::table('blog_sections')
            ->select(['id', 'content'])
            ->orderBy('id')
            ->each(function (object $section) {
                $content = trim((string) ($section->content ?? ''));

                if ($content === '' || str_starts_with($content, '<')) {
                    return;
                }

                // A blank line starts a new paragraph; a single line break stays a <br>
                $paragraphs = preg_split('/\R\s*\R/', $content) ?: [$content];

                $html = collect($paragraphs)
                    ->map(fn (string $paragraph) => '<p>'.nl2br(e(trim($paragraph)), false).'</p>')
                    ->implode('');

                DB::table('blog_sections')->where('id', $section->id)->update(['content' => $html]);
            });
    }

    /**
     * Reverse the migrations.
     *
     * Nothing to undo: HTML content still works if this migration is rolled back.
     */
    public function down(): void
    {
        //
    }
};
