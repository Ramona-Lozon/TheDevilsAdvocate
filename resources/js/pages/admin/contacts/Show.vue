<script setup lang="ts">
import { Form, Head, Link, router } from '@inertiajs/vue3';
import InputError from '@/components/InputError.vue';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// These come from Admin\ContactController@show
const props = defineProps<{
    contact: {
        id: number;
        name: string;
        email: string;
        msg: string;
        created_at: string;
    };
    replies: {
        id: number;
        subject: string;
        body: string;
        sent_by: string | null;
        created_at: string;
    }[];
    defaultSubject: string;
}>();

defineOptions({
    layout: {
        breadcrumbs: [{ title: 'Messages', href: '/admin/contacts' }],
    },
});

const formatDateTime = (date: string) =>
    new Date(date).toLocaleString('en-CA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    });

function deleteMessage() {
    if (confirm(`Delete the message from ${props.contact.name}? Its replies will be deleted too. This can't be undone.`)) {
        router.delete(`/admin/contacts/${props.contact.id}`);
    }
}
</script>

<template>
    <Head :title="`Message from ${contact.name}`" />

    <div class="flex max-w-3xl flex-col gap-4 p-4">
        <div class="flex items-center justify-between gap-4">
            <Link href="/admin/contacts" class="text-sm underline">&larr; All messages</Link>
            <Button variant="destructive" size="sm" @click="deleteMessage">Delete</Button>
        </div>

        <!-- the original message -->
        <Card>
            <CardHeader>
                <CardTitle>{{ contact.name }}</CardTitle>
                <CardDescription>
                    <a :href="`mailto:${contact.email}`" class="underline">{{ contact.email }}</a>
                    · {{ formatDateTime(contact.created_at) }}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p class="whitespace-pre-line">{{ contact.msg }}</p>
            </CardContent>
        </Card>

        <!-- replies already sent -->
        <Card v-for="reply in replies" :key="reply.id" class="ml-6 bg-muted/40">
            <CardHeader>
                <CardTitle class="text-base">{{ reply.subject }}</CardTitle>
                <CardDescription>
                    Sent {{ formatDateTime(reply.created_at) }}
                    <template v-if="reply.sent_by">by {{ reply.sent_by }}</template>
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p class="whitespace-pre-line">{{ reply.body }}</p>
            </CardContent>
        </Card>

        <!-- reply form -->
        <Card>
            <CardHeader>
                <CardTitle class="text-base">Reply by email</CardTitle>
                <CardDescription>
                    Sent to {{ contact.email }}. The email starts with "Hi {{ contact.name }}," and
                    ends with your signature and a quote of their message, so just write the middle.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form
                    :action="`/admin/contacts/${contact.id}/reply`"
                    method="post"
                    class="space-y-4"
                    reset-on-success
                    :options="{ preserveScroll: true }"
                    v-slot="{ errors, processing }"
                >
                    <div class="grid gap-2">
                        <Label for="subject">Subject</Label>
                        <Input
                            id="subject"
                            name="subject"
                            :default-value="defaultSubject"
                            maxlength="200"
                            required
                        />
                        <InputError :message="errors.subject" />
                    </div>

                    <div class="grid gap-2">
                        <Label for="body">Message</Label>
                        <textarea
                            id="body"
                            name="body"
                            rows="8"
                            maxlength="10000"
                            required
                            class="w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-sm dark:bg-input/30"
                        />
                        <InputError :message="errors.body" />
                    </div>

                    <Button :disabled="processing">
                        {{ processing ? 'Sending…' : 'Send reply' }}
                    </Button>
                </Form>
            </CardContent>
        </Card>
    </div>
</template>
