<?php

namespace Database\Seeders;

use App\Models\Blog;
use App\Models\Media;
use Illuminate\Database\Seeder;

class BlogSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * Requires MediaSeeder to have run first (images are looked up by name).
     */
    public function run(): void
    {
        // Look up media library IDs by name, e.g. $media['avi-lewis']
        $media = Media::pluck('id', 'name');

        // ---------------------------------------------------------------
        // Hello London (greeting post, comes before the ACORN post)
        // ---------------------------------------------------------------

        $hello = Blog::create([
            'title' => 'Hello London',
            'slug' => 'hello-london',
            'excerpt' => 'Welcome to my blog! Here I will be talking about business updates, new ventures, and fun things ahead.',
            'hero_media_id' => $media['tda-logo'],
            'published_at' => '2026-02-01', // TODO: replace with the real posting date
        ]);

        // One section per paragraph, no section images
        $paragraphs = [
            'Hello London,',

            <<<'TEXT'
            Welcome to my blog! Here I will be talking about business updates, new ventures, and fun things ahead. To start off I want to give a quick rundown of my prep for the 2026 Tax Season, which has just started!
            TEXT,

            <<<'TEXT'
            My humble little side gig has slowly but surely grown into a full on business. This past year has been one of growth and change, I claimed the business name, "The Devil's Advocate," on a lucky catch, using the loopholes of idle, non-renewed names. I had countless ideas for my business name, but sealed the deal thanks to the charming archdevil Raphael in the 2023 smash hit, Baldur's Gate 3. From there, I formed a partnership with my designer, Ramona Lozon, to create a logo, business card and website.
            TEXT,

            <<<'TEXT'
            I have been tirelessly working on Networking, handing out business cards and 'schmoozing' whenever possible, securing clients coast to coast. All the while, I have been doing my best to make an impact in the local community. You may have seen me at local LGBTQ+ events, Urban League meetings, Pillar events or protests. In 2025 I became Vice-Chair to London's Accessibility Community Advisory Committee, helping me give voice to the concerns many of my clients face about issues in civic matters and transit. I recently joined ACORN to better understand and aid the ongoing housing crisis, something I know all too personally.
            TEXT,

            <<<'TEXT'
            Life has been busy, but I'm happy to be a part of this community that's become home.
            TEXT,
        ];

        foreach ($paragraphs as $index => $paragraph) {
            $hello->sections()->create([
                'position' => $index + 1,
                'content' => $this->paragraph($paragraph),
            ]);
        }

        // ---------------------------------------------------------------
        // ACORN National Convention and Spring Wrap up
        // ---------------------------------------------------------------

        $acorn = Blog::create([
            'title' => 'ACORN National Convention and Spring Wrap up',
            'slug' => 'acorn-national-convention-and-spring-wrap-up',
            'excerpt' => 'From June 6th to 8th, I attended the ACORN National Convention in Ottawa to broaden my knowledge and experience fighting predatory Landlords and legislation.',
            'hero_media_id' => $media['avi-lewis'],
            'published_at' => '2026-06-15',
        ]);

        $sections = [
            [
                'content' => <<<'TEXT'
                From June 6th to 8th, I attended the ACORN National Convention in Ottawa to broaden my knowledge and experience fighting predatory Landlords and legislation. ACORN, The “Association of Community Organizations for Reform Now” is an international, community union of low and moderate income people fighting and advocating for social and economic justice. I have been an active member of ACORN for several months, and have attended their events and rallies for years. When I was offered to join this convention, I jumped at the opportunity.
                TEXT,
            ],
            [
                'content' => <<<'TEXT'
                Over the course of the weekend, I took workshops on media training, the current state of Accessible Housing in Canada, and effective community outreach. I was one of over 300 passionate changemakers from across Canada, all of whom came with their own wealth of knowledge and life experience. I made friends and connections that will undoubtedly shape the work I am able to do at home in London for the better.
                TEXT,
            ],
            [
                'content' => <<<'TEXT'
                The trip started off slow, with many of us exhausted from the long commute, but quickly the energy and excitement around our shared goals took over. By the morning of the second day, moods were running high, and everyone was raring to get out and start talking to the people of Ottawa. That evening we had our Convention Gala, where Avi Lewis, the leader of the New Democrat Party of Canada, and Aaron Vansintjan, The Founder of Uneven Earth and Policy Researcher at Foodsecure Canada spoke. Aaron's ambitious plans for a food secure nation and call for action was impressive. Avi spoke to the similarities between the NDP and ACORN’s mission statement, his predecessor Jagmeet Singh, and his revised platform for the party, one that has me excited for the NDP for the first time since Jack Layton was in office.
                TEXT,
                'media_id' => $media['avi-lewis'],
                'image_position' => 'right',
            ],
            [
                'content' => <<<'TEXT'
                I had an opportunity to speak to each of them, one on one, about my work at The Devil’s Advocate and my role in the London advocacy scene, which was a very inspiring experience. I was encouraged to build my skillset, share my knowledge, and even run for local government; something I have been mulling about the more I get involved with City Council. Apparently there aren’t too many people in the low-income support scene tackling it from a financial literacy standpoint, and they were impressed with my unique approach. As the night closed off, I joined my colleagues from the London Chapter on a night out, unpacking the busy day, and the call to action to follow.
                TEXT,
            ],
            [
                'content' => <<<'TEXT'
                The final day was the day of that action. Rising early, we were treated to a hearty breakfast before making our way to Downtown Ottawa. Starting from the University of Ottawa, we marched, picket signs in hand, chanting our mission statement to all those who would listen. The sheer number of us was impressive, 300+ strong, all clad in the signature ACORN red. We took every opportunity to speak with passersby about why we were there, what we stood for. There were a few that actively attempted to put us down, but many more in support.
                TEXT,
                'media_id' => $media['protest'],
                'image_position' => 'top',
            ],
            [
                'content' => <<<'TEXT'
                We occupied the Federal Housing Department office, demanding a meeting with Housing Minister Gregor Robertson following months of unanswered emails, calls and letters requesting the consultations and meetings regarding the National Housing Strategy’s renewal be public access. Rather than hear us, we were threatened with arrest and expelled without agreeing to our terms. Every year, ~46,000 affordable housing units are lost, leaving Canada having roughly 3.5% of its housing affordably priced– shockingly low compared to the average 6.9% average in the OECD, an intergovernmental organization of 38 developed countries.
                TEXT,
                'media_id' => $media['occupation'],
                'image_position' => 'left',
            ],
            [
                'content' => <<<'TEXT'
                From there we continued on to the National Court of Justice and Parliament Hill, where we were joined by Leah Gazan, MP of Winnipeg Centre, to make our final protest before disbanding for the event. All in all, an amazing experience, one that I will look fondly on for years to come. While it was disappointing to see the lack of support from government bodies in power, it just emphasizes how important it is that we not be silenced, that we continue speaking out for inequality and housing justice. I intended to grow my role in our local London ACORN chapters and spread the word. “The People United Will Never be Defeated!”
                TEXT,
            ],
        ];

        // Number the sections in the order they're listed above
        foreach ($sections as $index => $section) {
            $section['content'] = $this->paragraph($section['content']);
            $acorn->sections()->create($section + ['position' => $index + 1]);
        }
    }

    /**
     * Section content is saved as HTML (the CMS editor writes HTML), so wrap
     * the plain text above in a paragraph. e() escapes characters like < and &.
     */
    private function paragraph(string $text): string
    {
        return '<p>'.e(trim($text)).'</p>';
    }
}
