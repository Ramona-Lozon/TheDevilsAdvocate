<?php

namespace App\Services;

/**
 * Decides whether a contact form message looks like spam.
 *
 * It never blocks anything itself: ContactController saves flagged messages to the
 * CMS's Spam folder, so a real message caught by mistake can still be rescued.
 * Adjust the limits below if real messages keep ending up in Spam.
 */
class SpamFilter
{
    // People need more than a few seconds to fill in a name, email and message; bots don't.
    public const MIN_SECONDS_TO_SUBMIT = 3;

    // Spam is almost always link-heavy; real enquiries rarely include more than one or two.
    public const MAX_LINKS_IN_MESSAGE = 2;

    /**
     * Returns why the message looks like spam, or null if it looks fine.
     *
     * @param  array{name: string, email: string, msg: string}  $data
     * @param  int|null  $secondsToSubmit  time between the page loading and the form being sent;
     *                                     null if the form's timing token was missing or tampered with
     */
    public function reason(array $data, ?int $secondsToSubmit): ?string
    {
        if ($secondsToSubmit === null) {
            return 'Form timing token missing or tampered with';
        }

        if ($secondsToSubmit < self::MIN_SECONDS_TO_SUBMIT) {
            return "Sent only {$secondsToSubmit}s after the page loaded";
        }

        if ($this->countLinks($data['name']) > 0) {
            return 'Link in the name field';
        }

        $links = $this->countLinks($data['msg']);

        if ($links > self::MAX_LINKS_IN_MESSAGE) {
            return "{$links} links in the message";
        }

        return null;
    }

    /**
     * Counts web addresses, plus the link formats spam bots use for forums ([url] and <a>).
     */
    private function countLinks(string $text): int
    {
        $count = preg_match_all('~https?://\S+|www\.\S+|\[url[=\]]|<a\s~i', $text);

        // preg_match_all only returns false if the pattern itself is broken
        return $count === false ? 0 : $count;
    }
}
