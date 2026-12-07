<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('blogs', function (Blueprint $table) {
            $table->id();

            $table->string('title');
            $table->string('slug')->unique();           // used in the URL: /blog/{slug}
            $table->text('excerpt')->nullable();        // short preview for the blog directory

            // Hero image, picked from the media library
            $table->foreignId('hero_media_id')->nullable()->constrained('media')->nullOnDelete();

            $table->timestamp('published_at')->nullable(); // null = draft

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('blogs');
    }
};
