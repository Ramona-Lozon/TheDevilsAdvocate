<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * Outbound links shown as buttons at the end of a blog post.
     */
    public function up(): void
    {
        Schema::create('blog_links', function (Blueprint $table) {
            $table->id();

            // Deleting a post deletes its links
            $table->foreignId('blog_id')->constrained()->cascadeOnDelete();

            $table->string('label');                    // button text
            $table->string('url', 2048);
            $table->unsignedSmallInteger('position');   // order of the buttons

            $table->timestamps();

            $table->unique(['blog_id', 'position']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('blog_links');
    }
};
