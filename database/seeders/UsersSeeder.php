<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use RuntimeException;

class UsersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * Zoe's login details live in .env (ADMIN_EMAIL / ADMIN_PASSWORD), never in this
     * file, so they're never committed to git. They're read through config/admin.php:
     * env() returns null once the config is cached, so code should never call it directly.
     */
    public function run(): void
    {
        $email = config('admin.email');
        $password = config('admin.password');

        // Stop with a clear message instead of creating a broken account
        if (! is_string($email) || $email === '' || ! is_string($password) || $password === '') {
            throw new RuntimeException('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env before seeding.');
        }

        $user = User::create([
            'name' => 'Zoe Beecham',
            'email' => $email,
            'password' => $password, // hashed automatically by the User model's 'hashed' cast
        ]);

        // email_verified_at isn't in the model's Fillable list, so create() would silently
        // ignore it. This sets it directly so Zoe can reach /admin without a verification email.
        $user->markEmailAsVerified();
    }
}
