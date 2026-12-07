@extends('layouts.site')

@section('title', "About | The Devil's Advocate")
@section('hero-title', 'About')

@section('content')
<article id="about-section">
               
        <div id="about-title">
        </div>

        <div id="about-con">
            
            <div id="zoe-box">
                <img src="images/zoe.jpg" alt="The Devil's Advocate">
            </div>

            <div id="description-box">
                <p id="about-desc" class="paragraph-text">
                    Zoe Beecham is the founder of The Devil's Advocate, hailing from the small town of Toronto, Canada. At York University, she pioneered a LGBTQ+ inclusivity program for incoming students while double majoring in Gender Studies and Visual Arts, with a research focus in biblical feminism. <br><br>Outside of school, she was trained as a peer support worker, primarily focused on trans youth with mental health struggles. She collaborated with Sherbourne Health Centre to modernize and run "Gender Journeys", a step by step program to explore and offer support about Gender Dysphoria and Transition. This program ran several well-received 10 week groups, funded by the ARCH facility in Guelph. The framework of this program is used to this day by the LIHC and Londons Branch of the CMHA. <br><br>In London, she saw a growing need for affordable tax assistance and compassionate financial advice available to disadvantaged communities, outside of the brief offering of free, first come first serve clinics leading up to the annual Tax Season. With Education and Mentorship since 2020 provided by a local feminist tax firm she developed the skill set to incorporate The Devil's Advocate, and provide finance and tax support to the people that need it the most.
                </p>
                         

            </div>

        </div>

                    
            </article>

                    <section id="bottom-nav">
                        <button class="button">
                            <a class="title-font" href="{{ route('home') }}">home</a>
                        </button>
                    
                        <button class="button">
                            <a class="title-font" href="{{ route('blog') }}">Blog</a>
                        </button>
                        
                        <button class="button">
                            <a class="title-font" href="{{ route('contact') }}">Contact</a>
                        </button>
                        
                    </section>
@endsection