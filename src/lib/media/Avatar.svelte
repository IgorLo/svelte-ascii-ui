<script lang="ts">
  import type { Size } from '../types';

  let { name, src, fallback, size = 'm', decorative = false }: {
    name: string;
    src?: string;
    fallback?: { initials?: string; background: string; color: string };
    size?: Size;
    decorative?: boolean;
  } = $props();

  let failed = $state<string>();
  const initial = $derived(Array.from(name.trim())[0]?.toUpperCase() ?? '?');
</script>

<span class="aui-avatar" data-size={size} data-initials={fallback?.initials || undefined} role={decorative ? undefined : 'img'}
  style:background-color={fallback?.background} style:color={fallback?.color}
  aria-label={decorative ? undefined : name} aria-hidden={decorative || undefined}>
  {#if src && failed !== src}
    {#key src}
      {@const url = src}
      <img src={url} alt="" onerror={() => failed = url} onload={() => failed = undefined} />
    {/key}
  {:else}
    {fallback?.initials?.trim() || initial}
  {/if}
</span>

<style>
  .aui-avatar {
    --edge: 4px;
    --end: calc(100% - var(--edge));
    --side: 32px;
    display: inline-grid;
    place-items: center;
    flex: none;
    vertical-align: middle;
    inline-size: var(--side);
    block-size: var(--side);
    background: var(--accent);
    color: var(--bg);
    font-size: 15px;
    line-height: 1;
    clip-path: polygon(var(--edge) 0,var(--end) 0,var(--end) var(--edge),100% var(--edge),
      100% var(--end),var(--end) var(--end),var(--end) 100%,var(--edge) 100%,
      var(--edge) var(--end),0 var(--end),0 var(--edge),var(--edge) var(--edge));
  }
  .aui-avatar[data-size=s] { --side: 24px; --edge: 3px; font-size: 12px; }
  .aui-avatar[data-size=l] { --side: 48px; font-size: 22px;
    clip-path: polygon(8px 0,40px 0,40px 4px,44px 4px,44px 8px,48px 8px,48px 40px,44px 40px,
      44px 44px,40px 44px,40px 48px,8px 48px,8px 44px,4px 44px,4px 40px,0 40px,0 8px,4px 8px,4px 4px,8px 4px);
  }
  .aui-avatar { font-family: var(--avatar-font,var(--text-font)); }
  .aui-avatar[data-size][data-initials] { font-size: calc(var(--side) * .30); }
  img { inline-size: var(--side); block-size: var(--side); object-fit: cover; image-rendering: pixelated; }
</style>
