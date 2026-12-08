{{-- resources/views/partials/nav.blade.php --}}
<header class="header">
    <nav aria-label="Main">
        {{-- the logo is a background image, so the link needs a text label for screen readers --}}
        <a href="{{ route('home') }}" id="logo" aria-label="The Devil's Advocate home page"></a>

        {{-- a styled span rather than a heading: the page's real heading is the <h1> in the banner --}}
        <a id="tda-title" href="{{ route('home') }}" class="plain-text">
            <span class="title-font nav-title">The Devil's Advocate</span>
        </a>

        <a class="m-l-nav-item" href="{{ route('home') }}">Home</a>
        <a class="m-l-nav-item" href="{{ route('about') }}">About</a>
        <a class="m-l-nav-item" href="{{ route('blog') }}">Blog</a>
        <a class="m-l-nav-item" href="{{ route('contact') }}">Contact</a>

        {{-- a real <button>: reachable with Tab, works with Enter/Space, and announces whether the menu is open --}}
        <button type="button"
                class="hamburger"
                aria-label="Open menu"
                aria-expanded="false"
                aria-controls="mobile-menu">
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
        </button>

        <ul class="hamburger-dropdown" id="mobile-menu">
            <li><a href="{{ route('home') }}">Home</a></li>
            <li><a href="{{ route('about') }}">About</a></li>
            <li><a href="{{ route('blog') }}">Blog</a></li>
            <li><a href="{{ route('contact') }}">Contact</a></li>
        </ul>
    </nav>
</header>
