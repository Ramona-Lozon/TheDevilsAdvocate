// Shapes of the blog data passed between Laravel and the CMS pages.

/** One image from the media library (Admin\BlogController@mediaLibrary). */
export type MediaItem = {
    id: number;
    name: string;
    alt: string;
    original_path: string;
    mobile_path: string | null;
    desktop_path: string | null;
};

export type ImagePosition = 'left' | 'right' | 'top';

export type BlogStatus = 'draft' | 'scheduled' | 'published';

export type BlogSectionFields = {
    heading: string | null;
    /** HTML from the rich text editor */
    content: string;
    media_id: number | null;
    image_position: ImagePosition | null;
};

export type BlogLinkFields = {
    label: string;
    url: string;
};

/** Everything the blog form sends to BlogRequest. */
export type BlogFormFields = {
    title: string;
    slug: string;
    excerpt: string | null;
    hero_media_id: number | null;
    /** 'YYYY-MM-DD', or null for a draft */
    published_at: string | null;
    sections: BlogSectionFields[];
    links: BlogLinkFields[];
};

/** A small, browser-friendly version of an image, for thumbnails in the CMS. */
export function thumbnailSrc(media: MediaItem): string {
    return `/${media.mobile_path ?? media.desktop_path ?? media.original_path}`;
}
