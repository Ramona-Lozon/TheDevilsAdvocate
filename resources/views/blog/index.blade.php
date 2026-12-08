@extends('layouts.site')
@section('title', "Blog | The Devil's Advocate")
@section('hero-title', 'Blog')

@section('content')
<section class="blog-directory">
    {{-- a note, not a heading, so it's a paragraph styled like the old <h3> --}}
    <p class="title-font blog-note">*Note: All blog posts are written by hand without the use of generative AI.</p>

    <section class="blog-buttons">
        @forelse ($blogs as $blog)
            <a class="blog-button" href="{{ route('blog.show', $blog) }}">
                @if ($blog->heroImage)
                    {{-- decorative: the card's title already says what the post is --}}
                    @include('partials.picture', ['media' => $blog->heroImage, 'class' => 'image-preview', 'decorative' => true])
                @endif
                <div class="blog-post-details">
                    <h2 class="title-font">{{ $blog->title }}</h2>
                    <p class="paragraph-text">{{ $blog->excerpt }}</p>
                    <p class="paragraph-text">Posted: {{ $blog->published_at->format('F jS Y') }}</p>
                </div>
            </a>
        @empty
            <p class="paragraph-text">No posts yet, check back soon!</p>
        @endforelse
    </section>
</section>
@endsection