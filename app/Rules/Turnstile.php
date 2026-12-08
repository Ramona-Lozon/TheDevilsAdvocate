<?php

namespace App\Rules;

use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Throwable;

/**
 * Checks a Cloudflare Turnstile token with Cloudflare's Siteverify API.
 *
 * The widget on the page only *shows* a check; this server-side call is what actually
 * blocks bots, because a bot can post to /contact without ever loading the widget.
 *
 * It "fails closed": if the key is missing, Cloudflare can't be reached, or the token
 * is invalid or already used, the message is rejected rather than let through.
 */
class Turnstile implements ValidationRule
{
    private const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        $secret = config('services.turnstile.secret_key');

        if (! $secret) {
            Log::error('Turnstile: TURNSTILE_SECRET_KEY is not set in .env, so contact form messages are being rejected.');
            $fail('The verification check is not set up yet. Please try again later.');

            return;
        }

        try {
            $result = Http::asForm()
                ->timeout(10)
                ->post(self::VERIFY_URL, [
                    'secret' => $secret,
                    'response' => $value,
                    'remoteip' => request()->ip(),
                ])
                ->json();
        } catch (Throwable $e) {
            report($e); // logs the real error to storage/logs/laravel.log
            $fail('We could not verify your submission. Please try again.');

            return;
        }

        if (! ($result['success'] ?? false)) {
            // error-codes explain why, e.g. "timeout-or-duplicate" for an expired or reused token
            Log::info('Turnstile check failed', ['error-codes' => $result['error-codes'] ?? []]);
            $fail('The verification check failed. Please try again.');
        }
    }
}
