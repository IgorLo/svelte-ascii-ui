<script lang="ts">
  import { onMount } from 'svelte';
  import { Editor, Node, mergeAttributes } from '@tiptap/core';
  import StarterKit from '@tiptap/starter-kit';
  import Button from '../Button.svelte';
  import Toolbar from '../navigation/Toolbar.svelte';
  import { emptyRichTextDocument, type RichTextDocument, type RichTextImage, type RichTextLabels } from './rich-text';

  type Props = {
    value?: RichTextDocument;
    onChange?: (value: RichTextDocument) => void;
    onImages?: (files: File[]) => Promise<RichTextImage[]>;
    onPendingChange?: (pending: boolean) => void;
    label?: string;
    labels?: Partial<RichTextLabels>;
  };
  let { value = emptyRichTextDocument(), onChange, onImages, onPendingChange, label = 'Post body', labels = {} }: Props = $props();
  const componentId = $props.id();
  let surface: HTMLDivElement;
  let picker = $state<HTMLInputElement>();
  let editor: Editor | undefined = $state.raw();
  let revision = $state(0);
  let imageError = $state('');
  let linkUrl = $state('');
  let inserting = $state(false);

  const Figure = Node.create({
    name: 'figureImage', group: 'block', content: 'inline*',
    addAttributes() { return { src: { default: '', parseHTML: (element) => element.querySelector('img')?.getAttribute('src') }, alt: { default: '', parseHTML: (element) => element.querySelector('img')?.getAttribute('alt') } }; },
    parseHTML() { return [{ tag: 'figure[data-rich-text-image]', contentElement: 'figcaption' }]; },
    renderHTML({ HTMLAttributes }) {
      return ['figure', { 'data-rich-text-image': '' }, ['img', mergeAttributes(HTMLAttributes)], ['figcaption', 0]];
    },
  });

  onMount(() => {
    editor = new Editor({
      element: surface,
      extensions: [StarterKit.configure({ heading: { levels: [2, 3] }, link: { openOnClick: false } }), Figure],
      content: value.document,
      editorProps: {
        attributes: { role: 'textbox', 'aria-label': label, 'aria-multiline': 'true' },
        handleDrop: (view, event) => {
          const files = Array.from(event.dataTransfer?.files ?? []).filter((file) => file.type.startsWith('image/'));
          if (!files.length || !onImages) return false;
          event.preventDefault();
          if (!inserting) void insertImages(files, view.posAtCoords({ left: event.clientX, top: event.clientY })?.pos);
          return true;
        },
      },
      onUpdate: ({ editor: instance }) => { revision++; onChange?.({ version: 1, document: instance.getJSON() }); },
      onSelectionUpdate: () => { revision++; },
    });
    return () => editor?.destroy();
  });

  async function insertImages(files: File[], position?: number) {
    if (!onImages || !editor || !files.length || inserting) return;
    const instance = editor;
    let insertionPoint = position ?? instance.state.selection.from;
    const trackPosition = ({ transaction }: { transaction: import('@tiptap/pm/state').Transaction }) => {
      insertionPoint = transaction.mapping.map(insertionPoint, 1);
    };
    instance.on('transaction', trackPosition);
    imageError = '';
    inserting = true;
    onPendingChange?.(true);
    try {
      const images = await onImages(files);
      if (!instance.isDestroyed) {
        const resolved = instance.state.doc.resolve(insertionPoint);
        for (let depth = resolved.depth; depth > 0; depth--) {
          if (resolved.node(depth).type.name === 'figureImage') { insertionPoint = resolved.after(depth); break; }
        }
        if (!instance.commands.insertContentAt(insertionPoint, images.map((image) => ({ type: 'figureImage', attrs: image })))) throw new Error('Image insertion failed');
      }
    } catch {
      imageError = labels.imageError ?? 'Could not add the image. Try again.';
    } finally { instance.off('transaction', trackPosition); inserting = false; onPendingChange?.(false); }
  }
  function selectedFiles(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    const files = Array.from(input.files ?? []);
    input.value = '';
    void insertImages(files);
  }
  function active(name: string, attrs?: Record<string, unknown>) {
    void revision;
    return editor?.isActive(name, attrs) ?? false;
  }
</script>

<div class="rich-editor">
  <Toolbar label={labels.formatting ?? 'Text formatting'}>
    <Button size="s" label={labels.bold ?? 'Bold'} aria-pressed={active('bold')} onclick={() => editor?.chain().focus().toggleBold().run()} />
    <Button size="s" label={labels.italic ?? 'Italic'} aria-pressed={active('italic')} onclick={() => editor?.chain().focus().toggleItalic().run()} />
    <Button size="s" label={labels.heading ?? 'Heading'} aria-pressed={active('heading', { level: 2 })} onclick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()} />
    <Button size="s" label={labels.quote ?? 'Quote'} aria-pressed={active('blockquote')} onclick={() => editor?.chain().focus().toggleBlockquote().run()} />
    <Button size="s" label={labels.bulletList ?? 'Bulleted list'} aria-pressed={active('bulletList')} onclick={() => editor?.chain().focus().toggleBulletList().run()} />
    <Button size="s" label={labels.orderedList ?? 'Numbered list'} aria-pressed={active('orderedList')} onclick={() => editor?.chain().focus().toggleOrderedList().run()} />
    {#if onImages}
      <Button size="s" label={labels.addImages ?? 'Add images'} disabled={inserting} onclick={() => picker?.click()} />
      <input bind:this={picker} type="file" accept="image/*" multiple onchange={selectedFiles} hidden />
    {/if}
  </Toolbar>
  <div class="link-row">
    <label for={`${componentId}-link`}>{labels.link ?? 'Link'}</label>
    <input id={`${componentId}-link`} type="url" placeholder="https://" bind:value={linkUrl} />
    <Button size="s" label={labels.applyLink ?? 'Apply link'} onclick={() => { if (linkUrl && editor) editor.chain().focus().extendMarkRange('link').setLink({ href: linkUrl }).run(); }} />
    <Button size="s" label={labels.removeLink ?? 'Remove link'} onclick={() => editor?.chain().focus().unsetLink().run()} />
  </div>
  <div bind:this={surface} class="editor-surface"></div>
  {#if imageError}<p role="alert">{imageError}</p>{/if}
</div>

<style>
  .rich-editor { display: grid; gap: .75rem; }
  .link-row { display: flex; flex-wrap: wrap; gap: .5rem; align-items: center; }
  .link-row input { min-width: 10rem; flex: 1; padding: .4rem; }
  .editor-surface :global(.tiptap) { min-height: 16rem; padding: 1rem; border: 1px solid currentColor; overflow-wrap: anywhere; }
  .editor-surface :global(.tiptap:focus-visible) { outline: 2px solid currentColor; outline-offset: 3px; }
  .editor-surface :global(figure) { margin: 1rem 0; }
  .editor-surface :global(img) { display: block; max-width: 100%; height: auto; }
  .editor-surface :global(figcaption) { min-height: 1.5em; font-size: .9em; }
</style>
