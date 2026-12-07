@extends('layouts.site')

@section('title', "Contact | The Devil's Advocate")

@section('content')
<section id="contact-body">
    <!-- contact section-->
    <article id="contact-section">
        <h3 class="title-font" id="contactTitle">Contact</h3>

        <form id="contactForm" class="input-form" method="post" action="{{ route('contact.store') }}">
            @csrf

            <input class="form-box"
                   type="text"
                   name="name"
                   id="name"
                   placeholder="name"
                   value="{{ old('name') }}"
                   maxlength="100"
                   required>
            @error('name') <p class="form-error">{{ $message }}</p> @enderror

            <input class="form-box"
                   type="email"
                   name="email"
                   id="email"
                   placeholder="email"
                   value="{{ old('email') }}"
                   maxlength="255"
                   required>
            @error('email') <p class="form-error">{{ $message }}</p> @enderror

            {{-- keep the tags on one line: any whitespace between them would hide the placeholder --}}
            <textarea class="form-box" name="msg" id="msg" rows="6" placeholder="message" maxlength="5000" required>{{ old('msg') }}</textarea>
            @error('msg') <p class="form-error">{{ $message }}</p> @enderror

            {{-- spam trap: hidden from people, but bots fill it in --}}
            <div class="hp-field" aria-hidden="true">
                <label for="website">Leave this empty</label>
                <input type="text" name="website" id="website" tabindex="-1" autocomplete="off">
            </div>

            <input class="button title-font" id="send-button" type="submit" value="Send">

            <div class="title-font" id="feedback" role="status">{{ session('status') }}</div>
        </form>
    </article>
</section>
@endsection
