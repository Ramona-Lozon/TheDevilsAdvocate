@extends('layouts.site')

@section('title', "Contact | The Devil's Advocate")

@section('content')
<section id="contact-body">
    <!-- contact section-->
    <article id="contact-section">
        <h2 class="title-font" id="contactTitle">Contact</h2>

        {{-- novalidate: let Laravel's error messages (which screen readers announce) handle
             validation instead of the browser's pop-up bubbles --}}
        <form id="contactForm" class="input-form" method="post" action="{{ route('contact.store') }}" novalidate>
            @csrf

            {{-- time trap: the moment the page loaded, encrypted so it can't be faked.
                 Forms sent back in under 3 seconds are almost always bots (see SpamFilter). --}}
            <input type="hidden" name="form_started" value="{{ encrypt(now()->timestamp) }}">

            {{-- Every field has a <label>. They're visually hidden to keep the design,
                 but screen readers read them, and clicking them focuses the field. --}}
            <label for="name" class="visually-hidden">Name</label>
            <input class="form-box"
                   type="text"
                   name="name"
                   id="name"
                   placeholder="name"
                   value="{{ old('name') }}"
                   maxlength="100"
                   autocomplete="name"
                   required
                   @error('name') aria-invalid="true" aria-describedby="name-error" @enderror>
            @error('name') <p class="form-error" id="name-error">{{ $message }}</p> @enderror

            <label for="email" class="visually-hidden">Email address</label>
            <input class="form-box"
                   type="email"
                   name="email"
                   id="email"
                   placeholder="email"
                   value="{{ old('email') }}"
                   maxlength="255"
                   autocomplete="email"
                   required
                   @error('email') aria-invalid="true" aria-describedby="email-error" @enderror>
            @error('email') <p class="form-error" id="email-error">{{ $message }}</p> @enderror

            <label for="msg" class="visually-hidden">Message</label>
            {{-- keep the tags on one line: any whitespace between them would hide the placeholder --}}
            <textarea class="form-box" name="msg" id="msg" rows="6" placeholder="message" maxlength="5000" required @error('msg') aria-invalid="true" aria-describedby="msg-error" @enderror>{{ old('msg') }}</textarea>
            @error('msg') <p class="form-error" id="msg-error">{{ $message }}</p> @enderror

            {{-- spam trap: hidden from people, but bots fill it in --}}
            <div class="hp-field" aria-hidden="true">
                <label for="website">Leave this empty</label>
                <input type="text" name="website" id="website" tabindex="-1" autocomplete="off">
            </div>

            {{-- Cloudflare Turnstile bot check. The sitekey comes from TURNSTILE_SITE_KEY in .env,
                 so local uses the test key and the live site the real one, with no code changes.
                 When the visitor passes, the widget adds a hidden "cf-turnstile-response" field
                 that ContactController checks with Cloudflare before saving the message. --}}
            <div class="cf-turnstile"
                 data-sitekey="{{ config('services.turnstile.site_key') }}"
                 data-theme="dark"
                 data-language="en-us"></div>
            @error('cf-turnstile-response') <p class="form-error" id="turnstile-error">{{ $message }}</p> @enderror

            <input class="button title-font" id="send-button" type="submit" value="Send">

            {{-- role="status": screen readers announce the "message sent" confirmation --}}
            <div class="title-font" id="feedback" role="status">{{ session('status') }}</div>
        </form>
    </article>
</section>
@endsection

{{-- Cloudflare's script turns the <div class="cf-turnstile"> above into the widget.
     It's only loaded on this page, so the rest of the site doesn't download it. --}}
@push('scripts')
    <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
@endpush
