<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * Email replies sent from the CMS, so each message keeps a history of its replies.
     */
    public function up(): void
    {
        Schema::create('contact_replies', function (Blueprint $table) {
            $table->id();

            // deleting a message deletes its replies
            $table->foreignId('contact_id')->constrained('contacts')->cascadeOnDelete();

            // who sent the reply (kept even if that account is later deleted)
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();

            $table->string('subject');
            $table->text('body');

            $table->timestamps(); // created_at = when the email was sent
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('contact_replies');
    }
};
