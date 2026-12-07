<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * A blog post has as many sections as the author wants. Each section is a
     * block of content with an optional image from the media library.
     */
    public function up(): void
    {
        Schema::create('blog_sections', function (Blueprint $table) {
            $table->id();

            // Deleting a post deletes its sections
            $table->foreignId('blog_id')->constrained()->cascadeOnDelete();

            $table->unsignedSmallInteger('position');   // order within the post (1, 2, 3...)
            $table->string('heading')->nullable();
            $table->text('content');

            // Optional image. Deleting the media row just removes it from the section.
            $table->foreignId('media_id')->nullable()->constrained('media')->nullOnDelete();

            // Where the image sits relative to the content: 'left', 'right' or 'top'
            $table->string('image_position')->nullable();

            $table->timestamps();

            $table->unique(['blog_id', 'position']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('blog_sections');
    }
};
