<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        $seeders = [
            UsersSeeder::class,
            MediaSeeder::class,     // media library first: blogs and sections point at it
            BlogSeeder::class,
            BlogLinksSeeder::class,
        ];

        // ContactsSeeder creates fake sample messages for testing the CMS,
        // so it only runs locally, never on the live site (APP_ENV=production)
        if (! app()->isProduction()) {
            $seeders[] = ContactsSeeder::class;
        }

        $this->call($seeders);
    }
}
