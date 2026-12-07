<?php

namespace App\Http\Controllers;

use App\Models\Contacts;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    /**
     * POST /contact
     * Save a message from the website's contact form.
     */
    public function store(Request $request): RedirectResponse
    {
        // Spam trap: real visitors never see the hidden "website" field, but bots fill in
        // every field. Pretend it worked so the bot doesn't try again, and save nothing.
        if ($request->filled('website')) {
            return to_route('contact')->with('status', 'Thanks! Your message has been sent.');
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'email' => ['required', 'email', 'max:255'],
            'msg' => ['required', 'string', 'max:5000'],
        ], [
            'msg.required' => 'Please write a message.',
        ]);

        Contacts::create($validated);

        return to_route('contact')->with('status', 'Thanks! Your message has been sent.');
    }
}
