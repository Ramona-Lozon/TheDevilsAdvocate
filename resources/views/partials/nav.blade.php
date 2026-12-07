{{-- resources/views/partials/nav.blade.php --}}
<header class="header">
    <nav>
        <a href="{{ route('home') }}" id="logo"></a>
        <a id="tda-title" href="{{ route('home') }}" class="plain-text">
            <h3 class="title-font">The Devil's Advocate</h3>
        </a>

        <a class="m-l-nav-item" href="{{ route('home') }}">Home</a>
        <a class="m-l-nav-item" href="{{ route('about') }}">About</a>
        <a class="m-l-nav-item" href="{{ route('blog') }}">Blog</a>
        <a class="m-l-nav-item" href="{{ route('contact') }}">Contact</a>

        <div class="hamburger">
            <span></span>
            <span></span>
            <span></span>
        </div>

        <ul class="hamburger-dropdown">
            <li><a href="{{ route('home') }}">Home</a></li>
            <li><a href="{{ route('about') }}">About</a></li>
            <li><a href="{{ route('blog') }}">Blog</a></li>
            <li><a href="{{ route('contact') }}">Contact</a></li>
        </ul>
    </nav>
</header>