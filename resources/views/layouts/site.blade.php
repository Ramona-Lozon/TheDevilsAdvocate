<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title', "The Devil's Advocate")</title>
    {{-- Adobe Fonts kit (capellina-caps), same as the old site --}}
    <link rel="stylesheet" href="https://use.typekit.net/fcp0bnp.css">
    @vite(['resources/sass/main.scss', 'resources/js/site.ts'])
    {{-- page-specific scripts, added with @push('scripts') (e.g. Turnstile on the contact page) --}}
    @stack('scripts')
</head>
<body>
    @include('partials.nav')

    <section id="hero-section">
   
        <div id="hero-title-header">
            <div  id="hero-title">
                {{-- the page's main heading (screen reader users jump to it with the H key) --}}
                <h1 class="title-font">
                    @yield('hero-title', "The Devil's Advocate")
                        </h1>
                            </div>
                                <picture class="banner">
                                    <source media="(max-width: 600px)" srcset="{{ asset('images/london-street-mobile.webp') }}">
                                    <source media="(max-width: 1024px)" srcset="{{ asset('images/london-street-tablet.webp') }}">
                                    <img src="{{ asset('images/london-street-desktop.webp') }}" alt="London, Ontario street at night">
                                </picture>
                            </div>
    </section>

    <main>
        @yield('content')
    </main>

    @include('partials.footer')
</body>
</html>