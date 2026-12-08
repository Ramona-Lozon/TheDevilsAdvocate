@extends('layouts.site')
@section('title', $blog->title . " | The Devil's Advocate")
@section('hero-title', $blog->title)

@section('content')
    <section class="blog-content-box">
        @foreach ($blog->sections as $section)
            @if ($section->heading)
                <h2 class="title-font">{{ $section->heading }}</h2>
            @endif

            {{--
                Section content is HTML from the CMS editor (paragraphs, bold, links, lists).
                It was cleaned by App\Services\BlogContentSanitizer before it was saved,
                which is why it's safe to print unescaped with {!! !!} here.
            --}}
            @if (! $section->image)
                <div class="blog-content paragraph-text">{!! $section->content !!}</div>

            @elseif ($section->image_position === 'top')
                <div class="img-box">@include('partials.picture', ['media' => $section->image])</div>
                @if ($section->content !== '')
                    <div class="blog-content paragraph-text">{!! $section->content !!}</div>
                @endif

            @else {{-- left or right --}}
                <div class="dynamic-text {{ $section->image_position === 'left' ? 'image-left' : '' }}">
                    @if ($section->content !== '')
                        <div class="dynamic-box">
                            <div class="dynamic-content paragraph-text">{!! $section->content !!}</div>
                        </div>
                    @endif
                    <div class="img-box">@include('partials.picture', ['media' => $section->image])</div>
                </div>
            @endif
        @endforeach
    </section>

    @if ($blog->links->isNotEmpty())
        <section class="blog-link-box">
            @foreach ($blog->links as $link)
                <a class="blog-link button title-font" href="{{ $link->url }}" target="_blank" rel="noopener">
                    {{ $link->label }}
                </a>
            @endforeach
        </section>
    @endif
@endsection
