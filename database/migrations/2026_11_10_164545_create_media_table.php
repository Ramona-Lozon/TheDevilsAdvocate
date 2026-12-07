<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * The media table is a library of every image/video uploaded to the site.
     * Other tables (blogs, blog_sections, ...) point AT a media row; media
     * itself doesn't know where it's used, so one image can be reused anywhere.
     */
    public function up(): void
    {
        Schema::create('media', function (Blueprint $table) {
            $table->id();

            $table->string('type')->default('image');   // 'image' or 'video'
            $table->string('name')->unique();           // base name, e.g. 'avi-lewis'
            $table->string('alt');                      // alt text (images) / accessible label (videos)
            $table->string('caption')->nullable();

            // Paths are relative to /public, so use asset($media->desktop_path) in views
            $table->string('original_path');            // full-size source file
            $table->string('mobile_path')->nullable();
            $table->string('tablet_path')->nullable();
            $table->string('desktop_path')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('media');
    }
};
