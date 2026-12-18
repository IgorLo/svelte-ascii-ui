<script lang="ts">
  import type { Editor } from '@tiptap/core';
  import type { RichTextLabels } from './rich-text';
  import EditorTool from './EditorTool.svelte';
  import Icon from '../Icon.svelte';

  let { editor, position, options, src, alt }: {
    editor: Editor; position: () => number | undefined;
    options: () => { compact: boolean; labels: Partial<RichTextLabels>; revision: number };
    src: string; alt: string;
  } = $props();
  let { compact, labels, revision } = $derived(options());
  let preview = $state<HTMLDialogElement>();
  let marker = $state<{ top: number; left: number; width: number; destination: number }>();

  function drag(event: PointerEvent) {
    if (!event.isPrimary || !(event.currentTarget as Element).hasPointerCapture(event.pointerId)) return;
    const move = target(0);
    if (!move) return;
    marker = undefined;
    const start = editor.state.doc.resolve(move.pos);
    if (start.depth !== 0) return;
    let distance = Infinity;
    start.parent.forEach((node, offset) => {
      const block = editor.view.nodeDOM(offset);
      if (!(block instanceof HTMLElement)) return;
      const { top, bottom, left, width } = block.getBoundingClientRect();
      const after = event.clientY > (top + bottom) / 2;
      const edge = after ? bottom : top;
      const delta = Math.abs(event.clientY - edge);
      if (delta >= distance) return;
      distance = delta;
      marker = { top: edge, left, width, destination: after ? offset + node.nodeSize : offset };
    });
  }

  function drop(event: PointerEvent) {
    if (!event.isPrimary || !marker) return;
    const { destination } = marker;
    marker = undefined;
    const move = target(0);
    if (!move || destination === move.pos || destination === move.end) return;
    const tr = editor.state.tr.delete(move.pos, move.end);
    tr.insert(tr.mapping.map(destination), move.figure);
    editor.view.dispatch(tr);
  }

  function target(direction: number) {
    void revision;
    const pos = position();
    if (pos == null || editor.isDestroyed) return;
    const doc = editor.state.doc;
    const start = doc.resolve(pos);
    const figure = start.nodeAfter;
    if (figure?.type.name !== 'figureImage') return;
    const end = pos + figure.nodeSize;
    if (direction === 0) return { pos, end, figure, destination: pos, topLevel: start.depth === 0 };
    const adjacent = direction < 0 ? start.nodeBefore : doc.resolve(end).nodeAfter;
    if (!adjacent) return;
    const destination = pos + direction * adjacent.nodeSize;
    const index = start.index();
    const next = index + direction;
    if (!start.parent.canReplaceWith(next, next + 1, figure.type) ||
        !start.parent.canReplaceWith(index, index + 1, adjacent.type)) return;
    return { pos, end, figure, destination, topLevel: start.depth === 0 };
  }

  function change(direction: number) {
    const move = target(direction);
    if (!move) return;
    const { pos, end, figure, destination } = move;
    const transaction = editor.state.tr.delete(pos, end);
    if (direction) transaction.insert(destination, figure);
    editor.view.dispatch(transaction.scrollIntoView());
  }
</script>

<div class={['photo', { compact }]}>
  <img {src} {alt} draggable={compact ? false : undefined} />
  {#if compact}
    <div class="actions">
      {#if target(0)?.topLevel}
        <span class="grip" aria-hidden="true" title={labels.dragImage ?? 'Drag image'}
          onpointerdown={(e) => { if (e.isPrimary && e.button === 0) { e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); } }}
          onpointermove={drag} onpointerup={drop} onlostpointercapture={() => marker = undefined}>
          <Icon name="grip" />
        </span>
      {/if}
      <EditorTool icon="up" label={labels.moveUp ?? 'Move up'} disabled={!target(-1)} action={() => change(-1)} />
      <EditorTool icon="down" label={labels.moveDown ?? 'Move down'} disabled={!target(1)} action={() => change(1)} />
      <EditorTool icon="expand" label={labels.previewImage ?? 'Preview image'} action={() => preview?.showModal()} />
      <EditorTool icon="trash" label={labels.removeImage ?? 'Remove image'} action={() => change(0)} />
    </div>
    {#if marker}
      <span class="marker" style:top="{marker.top}px" style:left="{marker.left}px" style:width="{marker.width}px"></span>
    {/if}
    <dialog bind:this={preview} aria-label={labels.previewImage ?? 'Preview image'}>
      <EditorTool icon="close" label={labels.close ?? 'Close'} action={() => preview?.close()} />
      <img {src} {alt} />
    </dialog>
  {/if}
</div>

<style>
  .compact { position: relative; min-height: 56px; }
  .grip { display: grid; place-items: center; cursor: grab; width: 36px; touch-action: none; --icon-size: 16px; }
  .grip:active { color: var(--accent); cursor: grabbing; }
  .marker { position: fixed; height: 3px; background: var(--accent); z-index: 4; pointer-events: none; }
  @media(pointer: coarse) { .grip { width: 44px; } }
  .actions { display: flex; position: absolute; top: 6px; right: 6px; background: var(--bg); border: 1px solid var(--line); box-shadow: 3px 3px #0004; }
  dialog { background: var(--surface); border: 1px solid var(--line); padding: 8px; max-width: 95vw; }
  dialog::backdrop { background: #000a; }
  dialog img { max-height: 80dvh; }
</style>
