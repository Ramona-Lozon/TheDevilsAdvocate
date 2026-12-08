<?php

namespace Database\Seeders;

use App\Models\Contacts;
use Illuminate\Database\Seeder;

class ContactsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * Sample contact form messages so the CMS's Messages page has something to show
     * while developing. These are fake (generated names and emails), not real enquiries.
     */
    public function run(): void
    {
        for ($i = 0; $i < 4; $i++) {
            $contact = Contacts::create([
                'name' => fake()->name(),
                'email' => fake()->safeEmail(), // example.com addresses, so replies can't reach a real inbox
                'msg' => fake()->paragraphs(2, true),
            ]);

            // the two oldest are already read, the two newest are unread
            $contact->forceFill([
                'created_at' => now()->subDays(4 - $i),
                'read_at' => $i < 2 ? now()->subDays(3 - $i) : null,
            ])->save();
        }

        // one sample spam message, so the Spam folder has something to show
        Contacts::create([
            'name' => fake()->name(),
            'email' => fake()->safeEmail(),
            'msg' => 'Boost your SEO today! https://example.com/seo https://example.com/deal https://example.com/now',
            'is_spam' => true,
            'spam_reason' => '3 links in the message',
        ]);
    }
}
