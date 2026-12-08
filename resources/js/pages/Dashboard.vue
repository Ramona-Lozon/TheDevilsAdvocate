<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { dashboard } from '@/routes';

// These come from Admin\DashboardController@index
defineProps<{
    stats: {
        published: number;
        unpublished: number;
        media: number;
        unreadMessages: number;
    };
    latestBlogs: {
        id: number;
        title: string;
        slug: string;
        published_at: string | null;
        is_published: boolean;
        thumbnail: string | null;
    }[];
    latestContacts: {
        id: number;
        name: string;
        preview: string;
        is_read: boolean;
        created_at: string;
    }[];
}>();

defineOptions({
    layout: {
        breadcrumbs: [
            {
                title: 'Dashboard',
                href: dashboard(),
            },
        ],
    },
});

// "2026-06-15T00:00:00.000000Z" -> "June 15, 2026"
const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('en-CA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
</script>

<template>
    <Head title="Dashboard" />

    <div
        class="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4"
    >
        <!-- Site totals -->
        <div class="grid auto-rows-min gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Card>
                <CardHeader>
                    <CardDescription>Published posts</CardDescription>
                    <CardTitle class="text-3xl">{{
                        stats.published
                    }}</CardTitle>
                </CardHeader>
            </Card>
            <Card>
                <CardHeader>
                    <CardDescription>Drafts &amp; scheduled</CardDescription>
                    <CardTitle class="text-3xl">{{
                        stats.unpublished
                    }}</CardTitle>
                </CardHeader>
            </Card>
            <Card>
                <CardHeader>
                    <CardDescription>Images &amp; videos</CardDescription>
                    <CardTitle class="text-3xl">{{ stats.media }}</CardTitle>
                </CardHeader>
            </Card>
            <Card>
                <CardHeader>
                    <CardDescription>Unread messages</CardDescription>
                    <CardTitle class="text-3xl">
                        <Link href="/admin/contacts" class="hover:underline">
                            {{ stats.unreadMessages }}
                        </Link>
                    </CardTitle>
                </CardHeader>
            </Card>
        </div>

        <!-- Latest blog posts and recent messages, side by side on wide screens -->
        <div class="grid gap-4 xl:grid-cols-2">
            <!-- Latest blog posts -->
            <Card>
                <CardHeader>
                    <CardTitle>Latest blog posts</CardTitle>
                    <CardDescription>
                        The 5 most recently created posts, including drafts.
                        <Link href="/admin/blogs" class="underline"
                            >See all posts</Link
                        >
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <p
                        v-if="!latestBlogs.length"
                        class="text-sm text-muted-foreground"
                    >
                        No blog posts yet.
                    </p>

                    <ul v-else class="divide-y">
                        <li
                            v-for="blog in latestBlogs"
                            :key="blog.id"
                            class="flex items-center gap-4 py-3"
                        >
                            <img
                                v-if="blog.thumbnail"
                                :src="blog.thumbnail"
                                alt=""
                                class="size-12 shrink-0 rounded-md object-cover"
                            />
                            <div
                                v-else
                                class="size-12 shrink-0 rounded-md bg-muted"
                            />

                            <div class="min-w-0 flex-1">
                                <p class="truncate font-medium">
                                    {{ blog.title }}
                                </p>
                                <p class="text-sm text-muted-foreground">
                                    <template
                                        v-if="
                                            blog.is_published &&
                                            blog.published_at
                                        "
                                    >
                                        Published
                                        {{ formatDate(blog.published_at) }}
                                    </template>
                                    <template v-else-if="blog.published_at">
                                        Scheduled for
                                        {{ formatDate(blog.published_at) }}
                                    </template>
                                    <template v-else>Draft</template>
                                </p>
                            </div>

                            <div class="flex shrink-0 gap-4 text-sm">
                                <!-- a normal <a>, not <Link>: the public post is a Blade page, not an Inertia page -->
                                <a
                                    v-if="blog.is_published"
                                    :href="`/blog/${blog.slug}`"
                                    target="_blank"
                                    class="underline"
                                >
                                    View
                                </a>
                                <Link
                                    :href="`/admin/blogs/${blog.id}/edit`"
                                    class="underline"
                                >
                                    Edit
                                </Link>
                            </div>
                        </li>
                    </ul>
                </CardContent>
            </Card>

            <!-- Recent contact form messages -->
            <Card>
                <CardHeader>
                    <CardTitle>Recent messages</CardTitle>
                    <CardDescription>
                        The 5 newest contact form messages.
                        <Link href="/admin/contacts" class="underline"
                            >See all messages</Link
                        >
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <p
                        v-if="!latestContacts.length"
                        class="text-sm text-muted-foreground"
                    >
                        No messages yet.
                    </p>

                    <ul v-else class="divide-y">
                        <li v-for="contact in latestContacts" :key="contact.id">
                            <Link
                                :href="`/admin/contacts/${contact.id}`"
                                class="flex items-start gap-3 py-3"
                            >
                                <!-- dot for unread messages -->
                                <span
                                    class="mt-2 size-2 shrink-0 rounded-full"
                                    :class="
                                        contact.is_read
                                            ? 'bg-transparent'
                                            : 'bg-red-600'
                                    "
                                />
                                <div class="min-w-0 flex-1">
                                    <div
                                        class="flex items-baseline justify-between gap-4"
                                    >
                                        <p
                                            class="truncate"
                                            :class="{
                                                'font-semibold':
                                                    !contact.is_read,
                                            }"
                                        >
                                            {{ contact.name }}
                                        </p>
                                        <span
                                            class="shrink-0 text-sm text-muted-foreground"
                                        >
                                            {{ formatDate(contact.created_at) }}
                                        </span>
                                    </div>
                                    <p
                                        class="truncate text-sm text-muted-foreground"
                                    >
                                        {{ contact.preview }}
                                    </p>
                                </div>
                            </Link>
                        </li>
                    </ul>
                </CardContent>
            </Card>
        </div>
    </div>
</template>
