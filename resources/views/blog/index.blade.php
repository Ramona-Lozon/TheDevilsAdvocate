@extends('layouts.site')
@section('title', "Blog | The Devil's Advocate")
@section('hero-title', 'Blog')

@section('content')
    <h3 class="title-font">*Note: All blog posts are written by hand without the use of generative AI.</h3>

    <section class="blog-buttons">
        @forelse ($blogs as $blog)
            <a class="blog-button" href="{{ route('blog.show', $blog) }}">
                @if ($blog->heroImage)
                    @include('partials.picture', ['media' => $blog->heroImage, 'class' => 'image-preview'])
                @endif
                <div class="blog-post-details">
                    <h3 class="title-font">{{ $blog->title }}</h3>
                    <p class="paragraph-text">{{ $blog->excerpt }}</p>
                    <p class="paragraph-text">Posted: {{ $blog->published_at->format('F jS Y') }}</p>
                </div>
            </a>
        @empty
            <p class="paragraph-text">No posts yet, check back soon!</p>
        @endforelse
    </section>
@endsection