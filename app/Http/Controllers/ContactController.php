<?php

namespace App\Http\Controllers;

use App\Models\Contacts;
use App\Rules\Turnstile;
use App\Services\SpamFilter;
use Illuminate\Contracts\Encryption\DecryptException;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    /**
     * POST /contact
     * Save a message from the website's contact form.
     */
    public function store(Request $request, SpamFilter $spamFilter): RedirectResponse
    {
        // Spam trap: real visitors never see the hidden "website" field, but bots fill in
        // every field. Pretend it worked so the bot doesn't try again, and save nothing.
        if ($request->filled('website')) {
            return to_route('contact')->with('status', 'Thanks! Your message has been sent.');
        }

        $request->validate([
            'name' => ['required', 'string', 'max:100'],
            // rfc: a properly formed address; dns: its domain can actually receive email
            'email' => ['required', 'email:rfc,dns', 'max:255'],
            'msg' => ['required', 'string', 'max:5000'],
            // the token Cloudflare's widget adds to the form; checked with Cloudflare by the Turnstile rule
            'cf-turnstile-response' => ['required', 'string', 'max:2048', new Turnstile],
        ], [
            'email.email' => 'Please enter a valid email address.',
            'msg.required' => 'Please write a message.',
            'cf-turnstile-response.required' => 'Please complete the verification before sending.',
        ]);

        // the validated fields as plain strings (the Turnstile token isn't saved)
        $data = [
            'name' => $request->string('name')->toString(),
            'email' => $request->string('email')->toString(),
            'msg' => $request->string('msg')->toString(),
        ];

        // Likely spam still gets the normal "thanks" message (so bots learn nothing),
        // but is saved to the CMS's Spam folder instead of the inbox.
        $spamReason = $spamFilter->reason($data, $this->secondsToSubmit($request));

        Contacts::create([
            ...$data,
            'is_spam' => $spamReason !== null,
            'spam_reason' => $spamReason,
        ]);

        return to_route('contact')->with('status', 'Thanks! Your message has been sent.');
    }

    /**
     * How long the visitor took between loading the page and sending the form.
     * The start time is encrypted in the form (see contact.blade.php), so it can't be faked.
     * Returns null if the token is missing or has been tampered with.
     */
    private function secondsToSubmit(Request $request): ?int
    {
        $token = $request->input('form_started');

        if (! is_string($token)) {
            return null;
        }

        try {
            return now()->getTimestamp() - (int) decrypt($token);
        } catch (DecryptException) {
            return null;
        }
    }
}
