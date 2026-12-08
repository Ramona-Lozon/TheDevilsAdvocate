<?php

return [

    /*
    |--------------------------------------------------------------------------
    | CMS administrator
    |--------------------------------------------------------------------------
    |
    | Zoe's CMS login. UsersSeeder reads these once, on the first deploy, to
    | create her account. Code reads them through config('admin.email') rather
    | than env(), because env() returns null once the config has been cached.
    |
    | After the first deploy has created the account, remove ADMIN_PASSWORD
    | from the live .env; the next deploy will re-cache the config without it.
    |
    */

    'email' => env('ADMIN_EMAIL'),

    'password' => env('ADMIN_PASSWORD'),

];
