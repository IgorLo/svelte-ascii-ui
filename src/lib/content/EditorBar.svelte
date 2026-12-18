<script lang="ts">
  import { tick } from 'svelte';
  import type { Editor } from '@tiptap/core';
  import type { RichTextLabels } from './rich-text';
  import Button from '../Button.svelte';
  import EditorTool from './EditorTool.svelte';

  let { editor, revision, labels, pick, inserting }: {
    editor: Editor; revision: number; labels: Partial<RichTextLabels>; pick?: () => void; inserting: boolean;
  } = $props();

  let opened = $state(false);
  let invalid = $state(false);
  let url = $state('');
  let field = $state<HTMLInputElement>();

  function active(name: string, attrs?: Record<string, unknown>) {
    void revision;
    return editor.isActive(name, attrs);
  }

  function historyAvailable(action: 'undo' | 'redo') {
    void revision;
    return editor.can()[action]();
  }

  async function toggleLink() {
    opened = !opened;
    if (!opened) return editor.commands.focus();
    invalid = false;
    url = editor.getAttributes('link').href ?? '';
    await tick();
    field?.select();
    field?.focus();
  }

  function apply() {
    const href = url.trim();
    if (!URL.canParse(href) || !/^(https?:\/\/|mailto:|tel:)/i.test(href)) {
      invalid = true;
      return;
    }
    const chain = editor.chain().focus().extendMarkRange('link');
    if (editor.state.selection.empty && !editor.isActive('link')) {
      chain.insertContent({ type: 'text', text: href, marks: [{ type: 'link', attrs: { href } }] });
    } else {
      chain.setLink({ href });
    }
    invalid = !chain.run();
    opened = invalid;
  }
</script>

<div class="bar">
  <div class="tools" role="group" aria-label={labels.formatting ?? 'Text formatting'}>
    <EditorTool icon="bold" label={labels.bold ?? 'Bold'} pressed={active('bold')} action={() => editor.chain().focus().toggleBold().run()} />
    <EditorTool icon="italic" label={labels.italic ?? 'Italic'} pressed={active('italic')} action={() => editor.chain().focus().toggleItalic().run()} />
    <EditorTool icon="link" label={labels.link ?? 'Link'} expanded={opened} pressed={active('link')} action={toggleLink} />
    <span></span>
    <EditorTool icon="heading" label={labels.heading ?? 'Heading'} pressed={active('heading', { level: 2 })} action={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} />
    <EditorTool icon="blockquote" label={labels.quote ?? 'Quote'} pressed={active('blockquote')} action={() => editor.chain().focus().toggleBlockquote().run()} />
    <EditorTool icon="list" label={labels.bulletList ?? 'Bulleted list'} pressed={active('bulletList')} action={() => editor.chain().focus().toggleBulletList().run()} />
    <EditorTool icon="orderedList" label={labels.orderedList ?? 'Numbered list'} pressed={active('orderedList')} action={() => editor.chain().focus().toggleOrderedList().run()} />
    {#if pick}
      <span></span>
      <EditorTool icon="pic" label={labels.addImages ?? 'Add images'} disabled={inserting} action={pick} />
    {/if}
    <span class="space"></span>
    <EditorTool icon="undo" label={labels.undo ?? 'Undo'} disabled={!historyAvailable('undo')} action={() => editor.chain().focus().undo().run()} />
    <EditorTool icon="redo" label={labels.redo ?? 'Redo'} disabled={!historyAvailable('redo')} action={() => editor.chain().focus().redo().run()} />
  </div>
  {#if opened}
    <div class="links">
      <input class="aui-control" type="url" aria-label={labels.link ?? 'Link'} bind:this={field} bind:value={url}
        placeholder="https://" aria-invalid={invalid} oninput={() => invalid = false}
        onkeydown={(e) => {
          if (e.key === 'Enter') { e.preventDefault(); apply(); }
          if (e.key === 'Escape') { e.preventDefault(); void toggleLink(); }
        }} />
      <Button size="s" label={labels.applyLink ?? 'Apply link'} onclick={apply} />
      <Button size="s" label={labels.removeLink ?? 'Remove link'} onclick={() => {
        editor.chain().focus().extendMarkRange('link').unsetLink().run(); opened = false;
      }} />
      <EditorTool icon="close" label={labels.close ?? 'Close'} action={toggleLink} />
      {#if invalid}<div role="alert">{labels.invalidLink ?? 'Enter a valid web, email or telephone URL.'}</div>{/if}
    </div>
  {/if}
</div>

<style>
  .bar { position: sticky; top: 6px; z-index: 3; background: var(--surface); padding: 5px;
    box-shadow: 0 4px #0003; border: 1px solid var(--line); min-width: 0; }
  .tools { display: flex; align-items: center; gap: 3px; overflow-x: auto; scrollbar-width: thin; }
  span { border-left: 1px dashed var(--line); height: 20px; margin-inline: 5px; }
  .space { margin-left: auto; }
  .links { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; padding-top: 6px; }
  input { flex: 1 1 13rem; }
  [role=alert] { width: 100%; color: var(--danger); }
  @media(max-width: 760px) {
    .bar { order: 2; top: auto; bottom: env(safe-area-inset-bottom, 0px); }
    .tools { gap: 0; }
    span { margin-inline: 2px; }
    input { flex-basis: 100%; }
  }
</style>
