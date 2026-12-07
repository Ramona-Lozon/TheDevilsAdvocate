<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';
import { Badge } from '@/components/ui/badge';

// These come from Admin\ContactController@index. `contacts` is a Laravel paginator:
// `data` holds this page's messages, `links` the page-number buttons.
defineProps<{
    contacts: {
        data: {
            id: number;
            name: string;
            email: string;
            preview: string;
            is_read: boolean;
            replies_count: number;
            created_at: string;
        }[];
        links: { url: string | null; label: string; active: boolean }[];
        last_page: number;
    };
    unreadCount: number;
}>();

defineOptions({
    layout: {
        breadcrumbs: [{ title: 'Messages', href: '/admin/contacts' }],
    },
});

const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('en-CA', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
</script>

<template>
    <Head title="Messages" />

    <div class="flex flex-col gap-4 p-4">
        <div class="flex items-center gap-3">
            <h1 class="text-xl font-semibold">Messages</h1>
            <Badge v-if="unreadCount" variant="destructive">
                {{ unreadCount }} unread
            </Badge>
        </div>

        <p v-if="!contacts.data.length" class="text-sm text-muted-foreground">
            No messages yet. Messages sent through the website's contact form will appear here.
        </p>

        <ul v-else class="divide-y rounded-xl border">
            <li v-for="contact in contacts.data" :key="contact.id">
                <Link
                    :href="`/admin/contacts/${contact.id}`"
                    class="flex items-start gap-3 p-4 transition-colors hover:bg-muted/50"
                >
                    <!-- dot for unread messages -->
                    <span
                        class="mt-2 size-2 shrink-0 rounded-full"
                        :class="contact.is_read ? 'bg-transparent' : 'bg-red-600'"
                    />

                    <div class="min-w-0 flex-1">
                        <div class="flex items-baseline justify-between gap-4">
                            <p class="truncate" :class="{ 'font-semibold': !contact.is_read }">
                                {{ contact.name }}
                                <span class="font-normal text-muted-foreground">
                                    &lt;{{ contact.email }}&gt;
                                </span>
                            </p>
                            <span class="shrink-0 text-sm text-muted-foreground">
                                {{ formatDate(contact.created_at) }}
                            </span>
                        </div>
                        <p class="truncate text-sm text-muted-foreground">{{ contact.preview }}</p>
                        <p v-if="contact.replies_count" class="mt-1 text-xs text-muted-foreground">
                            Replied ({{ contact.replies_count }})
                        </p>
                    </div>
                </Link>
            </li>
        </ul>

        <!-- page numbers, only when there's more than one page -->
        <nav v-if="contacts.last_page > 1" class="flex flex-wrap gap-1">
            <template v-for="link in contacts.links" :key="link.label">
                <!-- labels come from Laravel and include &laquo; / &raquo; arrows, hence v-html -->
                <Link
                    v-if="link.url"
                    :href="link.url"
                    class="rounded-md border px-3 py-1 text-sm"
                    :class="{ 'bg-muted font-semibold': link.active }"
                    preserve-scroll
                >
                    <span v-html="link.label" />
                </Link>
                <span
                    v-else
                    class="rounded-md border px-3 py-1 text-sm text-muted-foreground"
                    v-html="link.label"
                />
            </template>
        </nav>
    </div>
</template>
