<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Mail\ContactReplyMail;
use App\Models\ContactReply;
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
     * GET /admin/contacts            (inbox)
     * GET /admin/contacts?folder=spam (spam folder)
     * Contact form messages, newest first, 20 per page.
     */
    public function index(Request $request): Response
    {
        $folder = $request->query('folder') === 'spam' ? 'spam' : 'inbox';

        $contacts = Contacts::query()
            ->where('is_spam', $folder === 'spam')
            ->withCount('replies')
            ->latest()
            ->paginate(20)
            ->withQueryString() // keeps ?folder=spam on the page-number links
            ->through(fn (Contacts $contact) => [
                'id' => $contact->id,
                'name' => $contact->name,
                'email' => $contact->email,
                'preview' => Str::limit($contact->msg, 120),
                'is_read' => $contact->read_at !== null,
                'replies_count' => $contact->replies_count,
                'spam_reason' => $contact->spam_reason,
                'created_at' => $contact->created_at,
            ]);

        return Inertia::render('admin/contacts/Index', [
            'contacts' => $contacts,
            'folder' => $folder,
            'unreadCount' => Contacts::inbox()->unread()->count(),
            'spamCount' => Contacts::spam()->count(),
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
            'contact' => $contact->only(['id', 'name', 'email', 'msg', 'is_spam', 'spam_reason', 'created_at']),
            'replies' => $contact->replies()->with('user:id,name')->get()
                ->map(fn (ContactReply $reply) => [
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
     * PATCH /admin/contacts/{contact}/spam
     * Move a message to the spam folder, or back to the inbox ("Not spam").
     */
    public function updateSpam(Request $request, Contacts $contact): RedirectResponse
    {
        $request->validate(['is_spam' => ['required', 'boolean']]);
        $isSpam = $request->boolean('is_spam');

        $contact->update([
            'is_spam' => $isSpam,
            'spam_reason' => $isSpam ? 'Marked as spam by '.$request->user()->name : null,
        ]);

        if ($isSpam) {
            Inertia::flash('toast', ['type' => 'success', 'message' => 'Moved to Spam.']);

            return to_route('admin.contacts.index');
        }

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Moved to the inbox.']);

        return to_route('admin.contacts.show', $contact);
    }

    /**
     * DELETE /admin/contacts/spam
     * Permanently delete everything in the spam folder (and any replies to those messages).
     */
    public function emptySpam(): RedirectResponse
    {
        $count = Contacts::spam()->count();

        Contacts::spam()->delete(); // their replies are removed by the database (cascadeOnDelete)

        Inertia::flash('toast', ['type' => 'success', 'message' => "Deleted {$count} spam ".Str::plural('message', $count).'.']);

        return to_route('admin.contacts.index', ['folder' => 'spam']);
    }

    /**
     * DELETE /admin/contacts/{contact}
     * Delete a message and its reply history.
     */
    public function destroy(Contacts $contact): RedirectResponse
    {
        $wasSpam = $contact->is_spam;

        $contact->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Message deleted.']);

        // go back to the folder the message was in
        return to_route('admin.contacts.index', $wasSpam ? ['folder' => 'spam'] : []);
    }
}
