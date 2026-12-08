<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';

// These come from BlogController@index: Inertia::render('admin/blogs/Index', ['blogs' => ...])
defineProps<{
    blogs: {
        id: number;
        title: string;
        slug: string;
        published_at: string | null;
    }[];
}>();

defineOptions({
    layout: {
        breadcrumbs: [{ title: 'Blog posts', href: '/admin/blogs' }],
    },
});
</script>

<template>
    <Head title="Blog posts" />

    <div class="flex flex-col gap-4 p-4">
        <h1 class="text-xl font-semibold">Blog posts</h1>

        <ul class="divide-y rounded-xl border">
            <li
                v-for="blog in blogs"
                :key="blog.id"
                class="flex items-center justify-between p-4"
            >
                <div>
                    <p class="font-medium">{{ blog.title }}</p>
                    <p class="text-sm text-muted-foreground">
                        {{
                            blog.published_at
                                ? `Published ${blog.published_at.slice(0, 10)}`
                                : 'Draft'
                        }}
                    </p>
                </div>
                <Link :href="`/admin/blogs/${blog.id}/edit`" class="underline">
                    Edit
                </Link>
            </li>
        </ul>
    </div>
</template>
