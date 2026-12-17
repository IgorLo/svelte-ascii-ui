<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';
  import { iconPaths, isEditorIcon, type IconName } from './icons/pixelarticons';

  let { name, label, class: className = '', ...attrs }: Omit<SVGAttributes<SVGSVGElement>, 'children' | 'role' | 'aria-label' | 'aria-hidden'> & { name: IconName; label?: string } = $props();
  const editor = $derived(isEditorIcon(name));
  const grid = $derived(name === 'reply' || name === 'message' ? 16 : editor ? 12 : 24);
</script>

<svg {...attrs} class={`aui-icon ${className}`} viewBox={`0 0 ${grid} ${grid}`} fill="currentColor" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
  <path d={iconPaths[name]} fill-rule={editor ? 'evenodd' : undefined}
    shape-rendering={editor ? 'crispEdges' : undefined}
    transform={name === 'redo' ? 'translate(12 0) scale(-1 1)' : name === 'down' ? 'translate(0 12) scale(1 -1)' : undefined} />
</svg>

<style>
  .aui-icon { display: block; inline-size: var(--icon-size,18px); block-size: var(--icon-size,18px); flex: none; }
</style>
