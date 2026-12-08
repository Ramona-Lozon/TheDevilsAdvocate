<script setup lang="ts">
import { Link, useForm } from '@inertiajs/vue3';
import { ArrowDown, ArrowUp, Plus, Trash2 } from '@lucide/vue';
import { computed, nextTick, ref, watch } from 'vue';
import MediaPicker from '@/components/blog/MediaPicker.vue';
import RichTextEditor from '@/components/blog/RichTextEditor.vue';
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
import type { BlogFormFields, ImagePosition, MediaItem } from '@/types/blog';

// The form used by both "New blog post" (Create.vue) and "Edit" (Edit.vue).
const props = defineProps<{
    /** the post's current values (empty for a new post) */
    initial: BlogFormFields;
    media: MediaItem[];
    /** where to send the form, e.g. /admin/blogs or /admin/blogs/3 */
    action: string;
    method: 'post' | 'put';
    submitLabel: string;
}>();

// ---- Form data -------------------------------------------------------------
// Each section and link gets a "uid" so Vue can keep track of it while
// they're moved around. It's removed again before the form is sent.
let nextUid = 1;
const uid = () => nextUid++;

const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD

const emptySection = () => ({
    uid: uid(),
    heading: '',
    content: '',
    media_id: null as number | null,
    image_position: 'right' as ImagePosition,
});

const form = useForm({
    title: props.initial.title,
    slug: props.initial.slug,
    excerpt: props.initial.excerpt ?? '',
    hero_media_id: props.initial.hero_media_id,
    published_at: props.initial.published_at,
    sections: props.initial.sections.length
        ? props.initial.sections.map((section) => ({
              uid: uid(),
              heading: section.heading ?? '',
              content: section.content,
              media_id: section.media_id,
              image_position: section.image_position ?? 'right',
          }))
        : [emptySection()],
    links: props.initial.links.map((link) => ({ uid: uid(), ...link })),
});

// Laravel sends errors for list items as "sections.0.content", "links.1.url"...
const errors = computed(
    () => form.errors as Record<string, string | undefined>,
);

// ---- Title and URL -----------------------------------------------------------
// On a new post the URL follows the title until it's edited by hand.
const slugEdited = ref(props.initial.slug !== '');

const slugify = (text: string) =>
    text
        .normalize('NFKD')
        .replace(/[̀-ͯ]/g, '') // é -> e
        .toLowerCase()
        .replace(/&/g, ' and ')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

watch(
    () => form.title,
    (title) => {
        if (!slugEdited.value) {
            form.slug = slugify(title);
        }
    },
);

function onSlugInput() {
    slugEdited.value = true;
}

// ---- Publishing -------------------------------------------------------------
const isPublished = computed({
    get: () => form.published_at !== null,
    set: (published: boolean) => {
        form.published_at = published ? today() : null;
    },
});

const isScheduled = computed(
    () => form.published_at !== null && form.published_at > today(),
);

// ---- Sections ---------------------------------------------------------------
function addSection() {
    form.sections.push(emptySection());
}

function removeSection(index: number) {
    const section = form.sections[index];
    const hasContent =
        section && (section.content !== '' || section.heading !== '');

    if (
        !hasContent ||
        confirm(`Remove section ${index + 1}? Its text will be lost.`)
    ) {
        form.sections.splice(index, 1);
    }
}

function moveSection(index: number, by: -1 | 1) {
    const target = index + by;

    if (target < 0 || target >= form.sections.length) {
        return;
    }

    const [section] = form.sections.splice(index, 1);
    form.sections.splice(target, 0, section);
}

const imagePositions: { value: ImagePosition; label: string }[] = [
    { value: 'right', label: 'Right of the text' },
    { value: 'left', label: 'Left of the text' },
    { value: 'top', label: 'Above the text' },
];

// ---- Links ------------------------------------------------------------------
function addLink() {
    form.links.push({ uid: uid(), label: '', url: '' });
}

function removeLink(index: number) {
    form.links.splice(index, 1);
}

// ---- Saving -----------------------------------------------------------------
const formElement = ref<HTMLFormElement | null>(null);

function submit() {
    form.transform((data) => ({
        ...data,
        sections: data.sections.map(({ uid: _uid, ...section }) => ({
            ...section,
            // no image, no position
            image_position: section.media_id ? section.image_position : null,
        })),
        links: data.links.map(({ uid: _uid, ...link }) => link),
    }));

    form[props.method](props.action, {
        preserveScroll: true,
        // jump to the first problem so it isn't missed further down the page
        onError: () =>
            nextTick(() => {
                const firstInvalid =
                    formElement.value?.querySelector<HTMLElement>(
                        '[aria-invalid="true"]',
                    );
                firstInvalid?.focus();
                firstInvalid?.scrollIntoView({ block: 'center' });
            }),
    });
}

// (bound rather than written as placeholder="https://..." because the
// type checker misreads the // in a plain attribute as a comment)
const urlPlaceholder = 'https://';

const textareaClass =
    'w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive md:text-sm dark:bg-input/30';
const selectClass =
    'h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:bg-input/30';
</script>

<template>
    <form
        ref="formElement"
        class="flex max-w-4xl flex-col gap-6"
        novalidate
        @submit.prevent="submit"
    >
        <!-- The post itself -->
        <Card>
            <CardHeader>
                <CardTitle class="text-base">Post details</CardTitle>
                <CardDescription>
                    The title, address and summary shown on the blog page.
                </CardDescription>
            </CardHeader>
            <CardContent class="grid gap-5">
                <div class="grid gap-2">
                    <Label for="title">Title</Label>
                    <Input
                        id="title"
                        v-model="form.title"
                        maxlength="200"
                        required
                        :aria-invalid="!!errors.title"
                        aria-describedby="title-error"
                    />
                    <InputError id="title-error" :message="errors.title" />
                </div>

                <div class="grid gap-2">
                    <Label for="slug">Web address</Label>
                    <div class="flex items-center gap-1 text-sm">
                        <span class="text-muted-foreground">/blog/</span>
                        <Input
                            id="slug"
                            v-model="form.slug"
                            maxlength="200"
                            :aria-invalid="!!errors.slug"
                            aria-describedby="slug-help slug-error"
                            @input="onSlugInput"
                        />
                    </div>
                    <p id="slug-help" class="text-sm text-muted-foreground">
                        Made from the title. Letters, numbers and dashes only.
                        Changing it on a published post breaks old links to it.
                    </p>
                    <InputError id="slug-error" :message="errors.slug" />
                </div>

                <div class="grid gap-2">
                    <Label for="excerpt">Summary</Label>
                    <textarea
                        id="excerpt"
                        v-model="form.excerpt"
                        rows="3"
                        maxlength="500"
                        :class="textareaClass"
                        :aria-invalid="!!errors.excerpt"
                        aria-describedby="excerpt-help excerpt-error"
                    />
                    <p id="excerpt-help" class="text-sm text-muted-foreground">
                        One or two sentences for the blog list page.
                    </p>
                    <InputError id="excerpt-error" :message="errors.excerpt" />
                </div>

                <div class="grid gap-2">
                    <span class="text-sm font-medium">Hero image</span>
                    <MediaPicker
                        v-model="form.hero_media_id"
                        :media="media"
                        label="Hero image"
                    />
                    <InputError :message="errors.hero_media_id" />
                </div>

                <fieldset class="grid gap-3">
                    <legend class="mb-2 text-sm font-medium">Visibility</legend>
                    <label class="flex items-center gap-2 text-sm">
                        <input
                            v-model="isPublished"
                            type="radio"
                            name="visibility"
                            :value="false"
                        />
                        Draft (only visible here in the CMS)
                    </label>
                    <label class="flex items-center gap-2 text-sm">
                        <input
                            v-model="isPublished"
                            type="radio"
                            name="visibility"
                            :value="true"
                        />
                        Published
                    </label>
                    <div v-if="form.published_at !== null" class="grid gap-2">
                        <Label for="published_at">Publish date</Label>
                        <Input
                            id="published_at"
                            v-model="form.published_at"
                            type="date"
                            class="w-fit"
                            :aria-invalid="!!errors.published_at"
                            aria-describedby="published-help published-error"
                        />
                        <p
                            id="published-help"
                            class="text-sm text-muted-foreground"
                        >
                            {{
                                isScheduled
                                    ? 'This date is in the future, so the post will appear on the site on that day.'
                                    : 'The post is shown on the site with this date.'
                            }}
                        </p>
                        <InputError
                            id="published-error"
                            :message="errors.published_at"
                        />
                    </div>
                </fieldset>
            </CardContent>
        </Card>

        <!-- Sections -->
        <div class="flex flex-col gap-4">
            <div>
                <h2 class="text-lg font-semibold">Sections</h2>
                <p class="text-sm text-muted-foreground">
                    A post is made of sections. Each one can have a heading,
                    text and an image.
                </p>
                <InputError :message="errors.sections" />
            </div>

            <Card
                v-for="(section, index) in form.sections"
                :key="section.uid"
                role="group"
                :aria-labelledby="`section-${section.uid}-title`"
            >
                <CardHeader class="flex flex-row items-center justify-between">
                    <CardTitle
                        :id="`section-${section.uid}-title`"
                        class="text-base"
                    >
                        Section {{ index + 1 }}
                    </CardTitle>
                    <div class="flex gap-1">
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            :disabled="index === 0"
                            :aria-label="`Move section ${index + 1} up`"
                            @click="moveSection(index, -1)"
                        >
                            <ArrowUp />
                        </Button>
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            :disabled="index === form.sections.length - 1"
                            :aria-label="`Move section ${index + 1} down`"
                            @click="moveSection(index, 1)"
                        >
                            <ArrowDown />
                        </Button>
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            :disabled="form.sections.length === 1"
                            :aria-label="`Remove section ${index + 1}`"
                            @click="removeSection(index)"
                        >
                            <Trash2 />
                        </Button>
                    </div>
                </CardHeader>
                <CardContent class="grid gap-5">
                    <div class="grid gap-2">
                        <Label :for="`section-${section.uid}-heading`"
                            >Heading (optional)</Label
                        >
                        <Input
                            :id="`section-${section.uid}-heading`"
                            v-model="section.heading"
                            maxlength="200"
                            :aria-invalid="
                                !!errors[`sections.${index}.heading`]
                            "
                        />
                        <InputError
                            :message="errors[`sections.${index}.heading`]"
                        />
                    </div>

                    <div class="grid gap-2">
                        <span
                            :id="`section-${section.uid}-text-label`"
                            class="text-sm font-medium"
                            >Text</span
                        >
                        <RichTextEditor
                            v-model="section.content"
                            :labelled-by="`section-${section.uid}-text-label`"
                            :described-by="`section-${section.uid}-text-error`"
                            :invalid="!!errors[`sections.${index}.content`]"
                        />
                        <InputError
                            :id="`section-${section.uid}-text-error`"
                            :message="errors[`sections.${index}.content`]"
                        />
                    </div>

                    <div class="grid gap-2">
                        <span class="text-sm font-medium"
                            >Image (optional)</span
                        >
                        <MediaPicker
                            v-model="section.media_id"
                            :media="media"
                            :label="`Section ${index + 1} image`"
                        />
                        <InputError
                            :message="errors[`sections.${index}.media_id`]"
                        />
                    </div>

                    <div v-if="section.media_id" class="grid gap-2">
                        <Label :for="`section-${section.uid}-position`"
                            >Image position</Label
                        >
                        <select
                            :id="`section-${section.uid}-position`"
                            v-model="section.image_position"
                            :class="[selectClass, 'w-fit']"
                        >
                            <option
                                v-for="option in imagePositions"
                                :key="option.value"
                                :value="option.value"
                            >
                                {{ option.label }}
                            </option>
                        </select>
                        <InputError
                            :message="
                                errors[`sections.${index}.image_position`]
                            "
                        />
                    </div>
                </CardContent>
            </Card>

            <Button
                type="button"
                variant="outline"
                class="w-fit"
                @click="addSection"
            >
                <Plus />
                Add section
            </Button>
        </div>

        <!-- Link buttons at the end of the post -->
        <Card>
            <CardHeader>
                <CardTitle class="text-base">Link buttons</CardTitle>
                <CardDescription>
                    Optional buttons at the end of the post, e.g. to an event
                    page or an article.
                </CardDescription>
            </CardHeader>
            <CardContent class="grid gap-4">
                <div
                    v-for="(link, index) in form.links"
                    :key="link.uid"
                    class="grid gap-3 rounded-md border p-3 sm:grid-cols-[1fr_2fr_auto] sm:items-start"
                >
                    <div class="grid gap-2">
                        <Label :for="`link-${link.uid}-label`"
                            >Button text</Label
                        >
                        <Input
                            :id="`link-${link.uid}-label`"
                            v-model="link.label"
                            maxlength="100"
                            :aria-invalid="!!errors[`links.${index}.label`]"
                        />
                        <InputError :message="errors[`links.${index}.label`]" />
                    </div>
                    <div class="grid gap-2">
                        <Label :for="`link-${link.uid}-url`">Web address</Label>
                        <Input
                            :id="`link-${link.uid}-url`"
                            v-model="link.url"
                            type="url"
                            :placeholder="urlPlaceholder"
                            maxlength="2048"
                            :aria-invalid="!!errors[`links.${index}.url`]"
                        />
                        <InputError :message="errors[`links.${index}.url`]" />
                    </div>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        class="sm:mt-7"
                        :aria-label="`Remove link ${index + 1}`"
                        @click="removeLink(index)"
                    >
                        <Trash2 />
                    </Button>
                </div>

                <Button
                    type="button"
                    variant="outline"
                    class="w-fit"
                    @click="addLink"
                >
                    <Plus />
                    Add link
                </Button>
            </CardContent>
        </Card>

        <!-- Save bar: stays at the bottom of the screen on long posts -->
        <div
            class="sticky bottom-0 flex flex-wrap items-center gap-3 border-t bg-background py-4"
        >
            <Button type="submit" :disabled="form.processing">
                {{ form.processing ? 'Saving…' : submitLabel }}
            </Button>
            <Link href="/admin/blogs" class="text-sm underline">Cancel</Link>
            <p
                v-if="form.hasErrors"
                class="text-sm text-red-600 dark:text-red-500"
                role="alert"
            >
                Some fields need fixing before this can be saved.
            </p>
            <p v-else-if="form.isDirty" class="text-sm text-muted-foreground">
                Unsaved changes
            </p>
        </div>
    </form>
</template>
