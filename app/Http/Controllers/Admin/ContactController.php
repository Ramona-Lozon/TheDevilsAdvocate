<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Mail\ContactReplyMail;
use App\Models\Contacts;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class ContactController extends Controller
{
    /**
     * GET /admin/contacts
     * Every contact form message, newest first, 20 per page.
     */
    public function index(): Response
    {
        $contacts = Contacts::withCount('replies')
            ->latest()
            ->paginate(20)
            ->through(fn (Contacts $contact) => [
                'id' => $contact->id,
                'name' => $contact->name,
                'email' => $contact->email,
                'preview' => Str::limit($contact->msg, 120),
                'is_read' => $contact->read_at !== null,
                'replies_count' => $contact->replies_count,
                'created_at' => $contact->created_at,
            ]);

        return Inertia::render('admin/contacts/Index', [
            'contacts' => $contacts,
            'unreadCount' => Contacts::unread()->count(),
        ]);
    }

    /**
     * GET /admin/contacts/{contact}
     * One message with its reply history and the reply form. Opening it marks it as read.
     */
    public function show(Contacts $contact): Response
    {
        if ($contact->read_at === null) {
            $contact->update(['read_at' => now()]);
        }

        return Inertia::render('admin/contacts/Show', [
            'contact' => $contact->only(['id', 'name', 'email', 'msg', 'created_at']),
            'replies' => $contact->replies()->with('user:id,name')->get()
                ->map(fn ($reply) => [
                    'id' => $reply->id,
                    'subject' => $reply->subject,
                    'body' => $reply->body,
                    'sent_by' => $reply->user?->name,
                    'created_at' => $reply->created_at,
                ]),
            'defaultSubject' => "Re: Your message to The Devil's Advocate",
        ]);
    }

    /**
     * POST /admin/contacts/{contact}/reply
     * Email a reply to the person who sent the message, then save it to the history.
     */
    public function reply(Request $request, Contacts $contact): RedirectResponse
    {
        $validated = $request->validate([
            'subject' => ['required', 'string', 'max:200'],
            'body' => ['required', 'string', 'max:10000'],
        ]);

        // Send first and only save the reply if the email actually went out,
        // so the history never shows a reply the person didn't receive.
        try {
            Mail::to($contact->email, $contact->name)
                ->send(new ContactReplyMail($contact, $validated['subject'], $validated['body']));
        } catch (Throwable $e) {
            report($e); // writes the real error to storage/logs/laravel.log

            Inertia::flash('toast', ['type' => 'error', 'message' => 'The email could not be sent. Check the mail settings in .env.']);

            return back();
        }

        $contact->replies()->create([
            ...$validated,
            'user_id' => $request->user()->id,
        ]);

        Inertia::flash('toast', ['type' => 'success', 'message' => "Reply sent to {$contact->email}."]);

        return to_route('admin.contacts.show', $contact);
    }

    /**
     * DELETE /admin/contacts/{contact}
     * Delete a message (e.g. spam) and its reply history.
     */
    public function destroy(Contacts $contact): RedirectResponse
    {
        $contact->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Message deleted.']);

        return to_route('admin.contacts.index');
    }
}
