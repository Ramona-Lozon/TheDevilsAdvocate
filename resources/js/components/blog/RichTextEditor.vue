<script setup lang="ts">
import {
    Bold,
    Italic,
    Link as LinkIcon,
    List,
    ListOrdered,
    Unlink,
} from '@lucide/vue';
import StarterKit from '@tiptap/starter-kit';
import { EditorContent, useEditor } from '@tiptap/vue-3';
import { nextTick, ref, useTemplateRef, watch } from 'vue';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// A small rich text editor (TipTap) for blog sections. It can only make
// paragraphs, bold, italics, links and lists: the same things the server's
// BlogContentSanitizer allows, so what Zoe sees here is what gets saved.
// Usage: <RichTextEditor v-model="section.content" labelled-by="some-label-id" />
const props = defineProps<{
    /** id of the visible label for this editor, for screen readers */
    labelledBy: string;
    /** id of an error message to announce with the editor */
    describedBy?: string;
    invalid?: boolean;
}>();

const html = defineModel<string>({ required: true });

const editor = useEditor({
    content: html.value,
    extensions: [
        StarterKit.configure({
            // turn off everything the toolbar doesn't offer
            heading: false,
            blockquote: false,
            code: false,
            codeBlock: false,
            horizontalRule: false,
            strike: false,
            underline: false,
            link: {
                openOnClick: false,
                autolink: true,
                defaultProtocol: 'https',
                protocols: ['http', 'https', 'mailto'],
            },
        }),
    ],
    editorProps: {
        attributes: {
            class: 'rich-text min-h-40 px-3 py-2 text-base outline-none md:text-sm',
            role: 'textbox',
            'aria-multiline': 'true',
            'aria-labelledby': props.labelledBy,
            ...(props.describedBy
                ? { 'aria-describedby': props.describedBy }
                : {}),
        },
    },
    onUpdate: ({ editor: current }) => {
        html.value = current.isEmpty ? '' : current.getHTML();
    },
});

// If the content is replaced from outside (e.g. the form is reset), show it
watch(html, (value) => {
    const current = editor.value;

    if (current && value !== (current.isEmpty ? '' : current.getHTML())) {
        current.commands.setContent(value, { emitUpdate: false });
    }
});

// ---- Links ---------------------------------------------------------------
// Clicking the link button opens a small address box under the toolbar.
const linkBoxOpen = ref(false);
const urlPlaceholder = 'https://example.com';
const linkUrl = ref('');
const linkInput = useTemplateRef<{ $el: HTMLInputElement }>('linkInput');

async function openLinkBox() {
    linkUrl.value = String(editor.value?.getAttributes('link').href ?? '');
    linkBoxOpen.value = true;
    await nextTick();
    linkInput.value?.$el.focus();
}

function closeLinkBox() {
    linkBoxOpen.value = false;
    editor.value?.commands.focus();
}

function applyLink() {
    let url = linkUrl.value.trim();

    if (url === '') {
        editor.value?.chain().focus().extendMarkRange('link').unsetLink().run();
        linkBoxOpen.value = false;

        return;
    }

    // "example.com" -> "https://example.com"; an email becomes a mailto: link
    if (!/^(https?:|mailto:)/i.test(url)) {
        url = url.includes('@') ? `mailto:${url}` : `https://${url}`;
    }

    const chain = editor.value?.chain().focus().extendMarkRange('link');

    // with no text selected, insert the address itself as the link text
    if (editor.value?.state.selection.empty && !editor.value.isActive('link')) {
        chain
            ?.insertContent({
                type: 'text',
                text: url.replace(/^mailto:/, ''),
                marks: [{ type: 'link', attrs: { href: url } }],
            })
            .run();
    } else {
        chain?.setLink({ href: url }).run();
    }

    linkBoxOpen.value = false;
}

function removeLink() {
    editor.value?.chain().focus().extendMarkRange('link').unsetLink().run();
}
</script>

<template>
    <div
        class="rounded-md border border-input shadow-xs focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50 dark:bg-input/30"
        :class="{ 'border-destructive': invalid }"
    >
        <div
            v-if="editor"
            class="flex flex-wrap gap-1 border-b border-input p-1"
            role="toolbar"
            aria-label="Text formatting"
        >
            <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Bold"
                :aria-pressed="editor.isActive('bold')"
                class="aria-pressed:bg-accent"
                @click="editor.chain().focus().toggleBold().run()"
            >
                <Bold />
            </Button>
            <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Italic"
                :aria-pressed="editor.isActive('italic')"
                class="aria-pressed:bg-accent"
                @click="editor.chain().focus().toggleItalic().run()"
            >
                <Italic />
            </Button>
            <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Add or edit link"
                :aria-pressed="editor.isActive('link')"
                :aria-expanded="linkBoxOpen"
                class="aria-pressed:bg-accent"
                @click="openLinkBox"
            >
                <LinkIcon />
            </Button>
            <Button
                v-if="editor.isActive('link')"
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Remove link"
                @click="removeLink"
            >
                <Unlink />
            </Button>
            <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Bulleted list"
                :aria-pressed="editor.isActive('bulletList')"
                class="aria-pressed:bg-accent"
                @click="editor.chain().focus().toggleBulletList().run()"
            >
                <List />
            </Button>
            <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Numbered list"
                :aria-pressed="editor.isActive('orderedList')"
                class="aria-pressed:bg-accent"
                @click="editor.chain().focus().toggleOrderedList().run()"
            >
                <ListOrdered />
            </Button>
        </div>

        <div
            v-if="linkBoxOpen"
            class="flex flex-wrap items-center gap-2 border-b border-input p-2"
        >
            <Input
                ref="linkInput"
                v-model="linkUrl"
                type="text"
                inputmode="url"
                :placeholder="urlPlaceholder"
                aria-label="Link address"
                class="h-8 min-w-48 flex-1"
                @keydown.enter.prevent="applyLink"
                @keydown.esc.prevent="closeLinkBox"
            />
            <Button type="button" size="sm" @click="applyLink"> Apply </Button>
            <Button
                type="button"
                variant="ghost"
                size="sm"
                @click="closeLinkBox"
            >
                Cancel
            </Button>
        </div>

        <EditorContent :editor="editor" />
    </div>
</template>

<style scoped>
/* Tailwind resets list and paragraph styles, so put them back inside the editor */
:deep(.rich-text p) {
    margin: 0.5rem 0;
}

:deep(.rich-text ul) {
    list-style: disc;
    padding-left: 1.5rem;
}

:deep(.rich-text ol) {
    list-style: decimal;
    padding-left: 1.5rem;
}

:deep(.rich-text li p) {
    margin: 0.125rem 0;
}

:deep(.rich-text a) {
    text-decoration: underline;
    color: var(--primary);
}
</style>
