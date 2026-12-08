<picture>
    @if ($media->mobile_path)
        <source media="(max-width: 600px)" srcset="{{ asset($media->mobile_path) }}">
    @endif
    @if ($media->tablet_path)
        <source media="(max-width: 1024px)" srcset="{{ asset($media->tablet_path) }}">
    @endif
    <img src="{{ asset($media->desktop_path ?? $media->original_path) }}"
         alt="{{ ($decorative ?? false) ? '' : $media->alt }}" class="{{ $class ?? '' }}">
</picture>