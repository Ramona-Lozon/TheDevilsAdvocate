{{-- Plain-text version of the reply email. {!! !!} skips HTML escaping, which plain text
     doesn't need (escaping would turn an apostrophe into &#039;). --}}
Hi {!! $contact->name !!},

{!! $replyBody !!}

Zoe Beecham
The Devil's Advocate

---
On {{ $contact->created_at->format('F j, Y') }}, you wrote:

{!! $contact->msg !!}
