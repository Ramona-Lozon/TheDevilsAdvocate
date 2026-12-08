<script setup lang="ts">
import { Head } from '@inertiajs/vue3';

type Media = {
    id: number;
    name: string;
    alt: string;
    original_path: string;
    desktop_path: string | null;
};

// These come from BlogController@edit: Inertia::render('admin/blogs/Edit', ['blog' => ..., 'media' => ...])
const props = defineProps<{
    blog: {
        id: number;
        title: string;
        hero_image: Media | null;
        sections: {
            id: number;
            position: number;
            heading: string | null;
            content: string;
            image_position: string | null;
            image: Media | null;
        }[];
        links: { id: number; label: string; url: string }[];
    };
    media: Media[];
}>();

defineOptions({
    layout: {
        breadcrumbs: [{ title: 'Blog posts', href: '/admin/blogs' }],
    },
});

const src = (m: Media) => `/${m.desktop_path ?? m.original_path}`;
</script>

<template>
    <Head :title="`Edit: ${props.blog.title}`" />

    <!-- Read-only for now: this shows the data arriving from Laravel.
         The editing form (useForm, add/remove sections, image picker) comes next. -->
    <div class="flex flex-col gap-6 p-4">
        <h1 class="text-xl font-semibold">{{ blog.title }}</h1>

        <img
            v-if="blog.hero_image"
            :src="src(blog.hero_image)"
            :alt="blog.hero_image.alt"
            class="max-h-48 w-fit rounded-lg"
        />

        <section
            v-for="section in blog.sections"
            :key="section.id"
            class="rounded-xl border p-4"
        >
            <p class="mb-2 text-sm text-muted-foreground">
                Section {{ section.position }}
                <span v-if="section.image">
                    · image: {{ section.image.name }} ({{
                        section.image_position
                    }})
                </span>
            </p>
            <p class="whitespace-pre-line">{{ section.content }}</p>
        </section>

        <p v-if="blog.links.length" class="text-sm text-muted-foreground">
            Links: {{ blog.links.map((l) => l.label).join(', ') }}
        </p>

        <p class="text-sm text-muted-foreground">
            {{ media.length }} images available in the media library.
        </p>
    </div>
</template>
