<script lang="ts">
  import type { Snippet } from 'svelte';
  import Avatar from '../media/Avatar.svelte';
  import type { Size } from '../types';

  let {
    id, author, avatar, time, datetime, quote, highlighted = false, size = 'm', children, actions
  }: {
    id?: string;
    author: string;
    avatar?: string;
    time: string;
    datetime?: string;
    quote?: { author?: string; text: string; href?: string };
    highlighted?: boolean;
    size?: Size;
    children: Snippet;
    actions?: Snippet;
  } = $props();
</script>

<article {id} aria-label={author} class={['aui-frame comment', { highlighted }]} data-size={size}>
  <header>
    <div class="identity">
      <Avatar name={author} src={avatar} decorative {size} />
      <span class="author">{author}</span>
    </div>
    {#if datetime}
      <time {datetime}>{time}</time>
    {:else}
      <span class="timestamp">{time}</span>
    {/if}
  </header>
  {#if quote}
    {#snippet excerpt()}
      {#if quote?.author}<span class="author">{quote.author}</span>{/if}
      {quote?.text}
    {/snippet}
    <blockquote>
      {#if quote.href?.startsWith('#') && quote.href.length > 1}
        <a class="aui-link" href={quote.href}>{@render excerpt()}</a>
      {:else}
        {@render excerpt()}
      {/if}
    </blockquote>
  {/if}
  <div class="body">{@render children()}</div>
  {#if actions}<footer>{@render actions()}</footer>{/if}
</article>

<style>
  .comment {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--field-gap);
    padding: calc(var(--panel-inset) / 2) var(--control-padding);
    overflow-wrap: anywhere;
    scroll-margin-block: 1em;
    background-color: var(--surface);
  }
  header, .identity, footer {
    display: flex;
    align-items: center;
    gap: var(--field-gap);
    min-width: 0;
  }
  header, footer { flex-wrap: wrap }
  .author {
    display: block;
    font: 0.85em/1.8 var(--comment-author-font, var(--text-font));
  }
  time, .timestamp, blockquote { color: var(--muted) }
  blockquote {
    margin: 0;
    border-inline-start: 2px dashed var(--accent);
    padding-inline-start: 1em;
    white-space: pre-line;
  }
  a {
    display: block;
    color: inherit;
    text-decoration: none;
  }
  a:hover, a:focus-visible { color: var(--accent); text-decoration: underline }
  .body { font-size: var(--font-size); white-space: pre-line }
  .comment:target { outline: 2px dashed var(--accent) }
  .highlighted { animation: highlight 1.8s ease-out }
  @keyframes highlight {
    0%, 25% { background-color: color-mix(in srgb, var(--accent) 25%, var(--surface)) }
    100% { background-color: var(--surface) }
  }
  @media (prefers-reduced-motion: reduce) {
    .highlighted { animation-timing-function: step-end }
  }
</style>
