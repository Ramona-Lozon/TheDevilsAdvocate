<script setup lang="ts">
import { Head, router } from '@inertiajs/vue3';
import { ExternalLink, Trash2 } from '@lucide/vue';
import BlogForm from '@/components/blog/BlogForm.vue';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { BlogFormFields, BlogStatus, MediaItem } from '@/types/blog';

// These come from Admin\BlogController@edit
const props = defineProps<{
    blog: BlogFormFields & { id: number; status: BlogStatus };
    media: MediaItem[];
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

function deletePost() {
    if (
        confirm(
            `Delete "${props.blog.title}"? Its sections and links will be deleted too. This can't be undone.`,
        )
    ) {
        router.delete(`/admin/blogs/${props.blog.id}`);
    }
}
</script>

<template>
    <Head :title="`Edit: ${blog.title}`" />

    <div class="flex flex-col gap-4 p-4">
        <div
            class="flex max-w-4xl flex-wrap items-center justify-between gap-3"
        >
            <div class="flex items-center gap-3">
                <h1 class="text-xl font-semibold">{{ blog.title }}</h1>
                <Badge
                    :variant="
                        blog.status === 'published' ? 'default' : 'outline'
                    "
                >
                    {{ statusLabel[blog.status] }}
                </Badge>
            </div>
            <div class="flex gap-2">
                <Button
                    v-if="blog.status === 'published'"
                    variant="outline"
                    size="sm"
                    as-child
                >
                    <a
                        :href="`/blog/${blog.slug}`"
                        target="_blank"
                        rel="noopener"
                    >
                        <ExternalLink />
                        View on site
                        <span class="sr-only">(opens in a new tab)</span>
                    </a>
                </Button>
                <Button variant="destructive" size="sm" @click="deletePost">
                    <Trash2 />
                    Delete
                </Button>
            </div>
        </div>

        <!-- :key makes the form start fresh from the saved values after each save -->
        <BlogForm
            :key="JSON.stringify(blog)"
            :initial="blog"
            :media="media"
            :action="`/admin/blogs/${blog.id}`"
            method="put"
            submit-label="Save changes"
        />
    </div>
</template>
