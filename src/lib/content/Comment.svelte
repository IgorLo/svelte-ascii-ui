<script lang="ts">
  import type { ComponentProps, Snippet } from 'svelte';
  import Icon from '../Icon.svelte';
  import Avatar from '../media/Avatar.svelte';
  import type { Size } from '../types';

  let {
    id, author, avatar, fallback, reply, time, datetime, quote, highlighted = false, size = 'm', children, actions
  }: {
    id?: string;
    author: string;
    avatar?: string;
    fallback?: ComponentProps<typeof Avatar>['fallback'];
    reply?: { label: string; expanded?: boolean; onclick: () => void };
    time: string;
    datetime?: string;
    quote?: { author?: string; text: string; href?: string };
    highlighted?: boolean;
    size?: Size;
    children: Snippet;
    actions?: Snippet;
  } = $props();
</script>

<article {id} aria-label={author} class={['comment', { highlighted }]} data-size={size}>
  <header>
    <Avatar name={author} src={avatar} {fallback} decorative {size} />
    <div class="identity">
      <span class="author">{author}</span>
      {#if datetime}
        <time {datetime}>{time}</time>
      {:else}
        <span class="timestamp">{time}</span>
      {/if}
    </div>
    {#if reply}
      <button type="button" aria-expanded={reply.expanded} onclick={reply.onclick}>
        <Icon name="reply" />{reply.label}
      </button>
    {/if}
  </header>
  {#if quote}
    {#snippet excerpt()}
      {#if quote?.author}<span class="author">{quote.author}</span> {/if}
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
    position: relative;
    gap: 6px;
    padding: 10px 14px 13px;
    border: 1px dashed color-mix(in srgb,var(--muted) 55%,var(--surface));
    font-size: var(--component-font);
    --avatar-font: var(--comment-author-font,var(--text-font));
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
  .comment::before, .comment::after {
    content: '';
    position: absolute;
    width: 9px;
    height: 9px;
    pointer-events: none;
    color: var(--accent);
    background: linear-gradient(currentColor 0 0) center/100% 1px no-repeat,
      linear-gradient(currentColor 0 0) center/1px 100% no-repeat;
  }
  .comment::before { left: -5px; top: -5px }
  .comment::after { right: -5px; bottom: -5px }
  .identity, footer { flex-wrap: wrap; row-gap: 0 }
  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-inline-start: auto;
    --icon-size: 16px;
    gap: 8px;
    min-height: 32px;
    max-width: 48%;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--accent);
    font: inherit;
    overflow-wrap: anywhere;
    cursor: pointer;
    flex: none;
  }
  button:hover, button:focus-visible { text-decoration: underline }
  button:focus-visible { outline: 2px dashed var(--accent); outline-offset: 2px }
  @media (pointer:coarse) { button { min-height: 44px; margin-block: -5px } }
  @media (max-width: 680px) {
    .comment { padding: 10px }
    button { gap: 4px }
    time, .timestamp { font-size: 11px }
  }
  .author {
    display: block;
    font: 0.85em/1.8 var(--comment-author-font, var(--text-font));
  }
  time, .timestamp, blockquote { color: var(--muted) }
  blockquote .author { display: inline; font-size: 10px }
  blockquote {
    font-size: 14px;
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
