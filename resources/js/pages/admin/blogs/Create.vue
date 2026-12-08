<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import BlogForm from '@/components/blog/BlogForm.vue';
import type { BlogFormFields, MediaItem } from '@/types/blog';

// These come from Admin\BlogController@create
defineProps<{
    media: MediaItem[];
}>();

defineOptions({
    layout: {
        breadcrumbs: [
            { title: 'Blog posts', href: '/admin/blogs' },
            { title: 'New blog post', href: '/admin/blogs/create' },
        ],
    },
});

// A new post starts as a draft with one empty section
const emptyPost: BlogFormFields = {
    title: '',
    slug: '',
    excerpt: null,
    hero_media_id: null,
    published_at: null,
    sections: [],
    links: [],
};
</script>

<template>
    <Head title="New blog post" />

    <div class="flex flex-col gap-4 p-4">
        <h1 class="text-xl font-semibold">New blog post</h1>

        <BlogForm
            :initial="emptyPost"
            :media="media"
            action="/admin/blogs"
            method="post"
            submit-label="Create post"
        />
    </div>
</template>
