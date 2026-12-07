{{-- HTML version of the reply email. e() escapes the text, nl2br() keeps Zoe's line breaks. --}}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>{{ $replySubject }}</title>
</head>
<body style="margin:0; padding:24px; background:#ffffff; color:#1a1a1a; font-family:Arial, Helvetica, sans-serif; font-size:16px; line-height:1.5;">
    <p style="margin:0 0 16px;">Hi {{ $contact->name }},</p>

    <div style="margin:0 0 24px;">{!! nl2br(e($replyBody)) !!}</div>

    <p style="margin:0 0 24px;">
        Zoe Beecham<br>
        The Devil's Advocate
    </p>

    <hr style="border:none; border-top:1px solid #dddddd; margin:24px 0;">

    <p style="margin:0 0 8px; color:#666666; font-size:14px;">
        On {{ $contact->created_at->format('F j, Y') }}, you wrote:
    </p>
    <blockquote style="margin:0; padding-left:12px; border-left:3px solid #dddddd; color:#666666; font-size:14px;">
        {!! nl2br(e($contact->msg)) !!}
    </blockquote>
</body>
</html>
