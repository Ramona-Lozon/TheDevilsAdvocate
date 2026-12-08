<?php

namespace App\Services;

use Symfony\Component\HtmlSanitizer\HtmlSanitizer;
use Symfony\Component\HtmlSanitizer\HtmlSanitizerConfig;

/**
 * Cleans the HTML that the CMS rich text editor sends before it's saved.
 *
 * The public blog page prints section content as raw HTML ({!! !!}), so this
 * is what keeps a pasted <script>, onclick="..." or javascript: link from
 * ever reaching a visitor. Anything not on the list below is removed; the text
 * inside it is kept.
 */
class BlogContentSanitizer
{
    private HtmlSanitizer $sanitizer;

    public function __construct()
    {
        $config = (new HtmlSanitizerConfig)
            // the same things the editor toolbar can make
            ->allowElement('p')
            ->allowElement('br')
            ->allowElement('strong')
            ->allowElement('em')
            ->allowElement('ul')
            ->allowElement('ol')
            ->allowElement('li')
            ->allowElement('a', ['href'])
            // links may only be web or email addresses (no javascript: or data:)
            ->allowLinkSchemes(['http', 'https', 'mailto'])
            // links in a post open in a new tab, safely
            ->forceAttribute('a', 'target', '_blank')
            ->forceAttribute('a', 'rel', 'noopener noreferrer')
            ->withMaxInputLength(200_000);

        $this->sanitizer = new HtmlSanitizer($config);
    }

    public function clean(string $html): string
    {
        $clean = trim($this->sanitizer->sanitize($html));

        // An editor with nothing typed in it still sends "<p></p>"
        return $this->hasText($clean) ? $clean : '';
    }

    /**
     * True when the HTML has something a reader would see, not just empty tags.
     */
    public function hasText(string $html): bool
    {
        $text = html_entity_decode(strip_tags($html), ENT_QUOTES | ENT_HTML5);

        return trim($text, " \t\n\r\0\x0B\u{00A0}") !== '';
    }
}
