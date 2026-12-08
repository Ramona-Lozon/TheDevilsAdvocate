<script setup lang="ts">
import { Head, Link, router } from '@inertiajs/vue3';
import { Plus } from '@lucide/vue';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { BlogStatus } from '@/types/blog';

// These come from Admin\BlogController@index
defineProps<{
    blogs: {
        id: number;
        title: string;
        slug: string;
        published_at: string | null;
        status: BlogStatus;
    }[];
}>();

defineOptions({
    layout: {
        breadcrumbs: [{ title: 'Blog posts', href: '/admin/blogs' }],
    },
});

const statusLabel: Record<BlogStatus, string> = {
    draft: 'Draft',
    scheduled: 'Scheduled',
    published: 'Published',
};

// "2026-06-15" -> "June 15, 2026" (parsed as a local date, not UTC midnight)
const formatDate = (date: string) =>
    new Date(`${date}T00:00:00`).toLocaleDateString('en-CA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

function deletePost(blog: { id: number; title: string }) {
    if (
        confirm(
            `Delete "${blog.title}"? Its sections and links will be deleted too. This can't be undone.`,
        )
    ) {
        router.delete(`/admin/blogs/${blog.id}`, { preserveScroll: true });
    }
}
</script>

<template>
    <Head title="Blog posts" />

    <div class="flex flex-col gap-4 p-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
            <h1 class="text-xl font-semibold">Blog posts</h1>
            <Button as-child>
                <Link href="/admin/blogs/create">
                    <Plus />
                    New blog post
                </Link>
            </Button>
        </div>

        <p v-if="blogs.length === 0" class="rounded-xl border p-6 text-sm">
            No posts yet. Use "New blog post" to write the first one.
        </p>

        <ul v-else class="divide-y rounded-xl border">
            <li
                v-for="blog in blogs"
                :key="blog.id"
                class="flex flex-wrap items-center justify-between gap-3 p-4"
            >
                <div class="flex flex-col gap-1">
                    <Link
                        :href="`/admin/blogs/${blog.id}/edit`"
                        class="font-medium hover:underline"
                    >
                        {{ blog.title }}
                    </Link>
                    <p
                        class="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                        <Badge
                            :variant="
                                blog.status === 'published'
                                    ? 'default'
                                    : 'outline'
                            "
                        >
                            {{ statusLabel[blog.status] }}
                        </Badge>
                        <span v-if="blog.published_at">{{
                            formatDate(blog.published_at)
                        }}</span>
                    </p>
                </div>
                <div class="flex items-center gap-2">
                    <Button variant="outline" size="sm" as-child>
                        <Link :href="`/admin/blogs/${blog.id}/edit`">
                            Edit <span class="sr-only">{{ blog.title }}</span>
                        </Link>
                    </Button>
                    <Button
                        v-if="blog.status === 'published'"
                        variant="ghost"
                        size="sm"
                        as-child
                    >
                        <a
                            :href="`/blog/${blog.slug}`"
                            target="_blank"
                            rel="noopener"
                        >
                            View
                            <span class="sr-only"
                                >{{ blog.title }} on the site (opens in a new
                                tab)</span
                            >
                        </a>
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        class="text-red-600 dark:text-red-500"
                        @click="deletePost(blog)"
                    >
                        Delete <span class="sr-only">{{ blog.title }}</span>
                    </Button>
                </div>
            </li>
        </ul>
    </div>
</template>
