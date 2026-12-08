@extends('layouts.site')
@section('title', $blog->title . " | The Devil's Advocate")
@section('hero-title', $blog->title)

@section('content')
    <section class="blog-content-box">
        @foreach ($blog->sections as $section)
            @if ($section->heading)
                <h2 class="title-font">{{ $section->heading }}</h2>
            @endif

            @if (! $section->image)
                <p class="blog-content paragraph-text">{{ $section->content }}</p>

            @elseif ($section->image_position === 'top')
                <div class="img-box">@include('partials.picture', ['media' => $section->image])</div>
                <p class="blog-content paragraph-text">{{ $section->content }}</p>

            @else {{-- left or right --}}
                <div class="dynamic-text {{ $section->image_position === 'left' ? 'image-left' : '' }}">
                    <div class="dynamic-box">
                        <p class="dynamic-content paragraph-text">{{ $section->content }}</p>
                    </div>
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