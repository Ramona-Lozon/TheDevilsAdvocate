<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * Adds a spam folder to contact form messages: suspected spam is kept (so a real
     * message flagged by mistake can be rescued) but shown separately from the inbox.
     */
    public function up(): void
    {
        Schema::table('contacts', function (Blueprint $table) {
            $table->boolean('is_spam')->default(false)->after('msg');
            $table->string('spam_reason')->nullable()->after('is_spam'); // why it was flagged, shown in the CMS
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('contacts', function (Blueprint $table) {
            $table->dropColumn(['is_spam', 'spam_reason']);
        });
    }
};
