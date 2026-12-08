<script setup lang="ts">
import { ImagePlus, X } from '@lucide/vue';
import { computed, ref } from 'vue';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { thumbnailSrc } from '@/types/blog';
import type { MediaItem } from '@/types/blog';

// Pick one image from the media library (or none).
// Usage: <MediaPicker v-model="form.hero_media_id" :media="media" label="Hero image" />
const props = defineProps<{
    media: MediaItem[];
    /** what the image is for, e.g. "Hero image" (used in button and dialog text) */
    label: string;
}>();

const selectedId = defineModel<number | null>({ required: true });

const open = ref(false);

const selected = computed(
    () => props.media.find((item) => item.id === selectedId.value) ?? null,
);

function choose(id: number | null) {
    selectedId.value = id;
    open.value = false;
}
</script>

<template>
    <div class="flex flex-wrap items-center gap-3">
        <img
            v-if="selected"
            :src="thumbnailSrc(selected)"
            :alt="selected.alt"
            class="h-20 w-28 rounded-md border object-cover"
        />
        <p v-else class="text-sm text-muted-foreground">No image</p>

        <Dialog v-model:open="open">
            <DialogTrigger as-child>
                <Button type="button" variant="outline" size="sm">
                    <ImagePlus />
                    {{ selected ? 'Change image' : 'Choose image' }}
                    <span class="sr-only">for {{ label }}</span>
                </Button>
            </DialogTrigger>

            <DialogContent class="max-h-[85vh] overflow-y-auto sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>{{ label }}</DialogTitle>
                    <DialogDescription>
                        Choose an image from the media library.
                    </DialogDescription>
                </DialogHeader>

                <p v-if="media.length === 0" class="text-sm">
                    The media library is empty.
                </p>

                <ul
                    v-else
                    class="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4"
                >
                    <li v-for="item in media" :key="item.id">
                        <button
                            type="button"
                            class="flex w-full flex-col gap-1 rounded-md border p-1 text-left text-xs outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-pressed:border-primary aria-pressed:ring-2 aria-pressed:ring-primary"
                            :aria-pressed="item.id === selectedId"
                            @click="choose(item.id)"
                        >
                            <img
                                :src="thumbnailSrc(item)"
                                alt=""
                                loading="lazy"
                                class="aspect-[4/3] w-full rounded object-cover"
                            />
                            <span class="truncate">{{ item.name }}</span>
                            <span class="sr-only">: {{ item.alt }}</span>
                        </button>
                    </li>
                </ul>
            </DialogContent>
        </Dialog>

        <Button
            v-if="selected"
            type="button"
            variant="ghost"
            size="sm"
            @click="choose(null)"
        >
            <X />
            Remove <span class="sr-only">{{ label }}</span>
        </Button>
    </div>
</template>
