@extends('layouts.site')

@section('title', "Home | The Devil's Advocate")

@section('content')
                        <article class="info-section">
                            <p id="description" class="paragraph-text">
                                "The Devil's Advocate is a LGBTQ+ run, London Ontario based accounting and advocacy firm founded in 2024. Our focus is on community, primarily serving small business owners, self employed locals, and people whose primary income is Ontario Works, Employment Insurance, WSIB and ODSP.  We offer affordable, sliding scale rates on a case by case basis to make sure our clients feel financially empowered in a judgement free environment.
                                <br><br>Money matters and government paperwork can be stressful and axiety inducing, don't go to a corporation that sells you a product, choose the devil you know, over the one you don’t.  

                            </p>
                                <h2 class="paragraph-text">
                                    Services include
                                </h2>

                            <ul>
                                <li class="paragraph-text">Tax Preparation</li>
                                    <li class="paragraph-text">Bookkeeping</li>
                                    <li class="paragraph-text">Accounting for self employed businesses</li>
                                        <li class="paragraph-text">Application assistance for EI, OW, ODSP, Name/Gender Marker change</li>
                                            <li class="paragraph-text">Tribunal assistance</li>
                                                <li class="paragraph-text">Continued financial advice for past customers</li>
                                </ul>
                        </article>

    <section id="bottom-nav">
        <button class="button">
            <a class="title-font" href="{{ route('about') }}">About</a>
        </button>
    
        <button class="button">
            <a class="title-font" href="{{ route('blog') }}">Blog</a>
        </button>
        
        <button class="button">
            <a class="title-font" href="{{ route('contact') }}">Contact</a>
        </button>
    </section>
@endsection