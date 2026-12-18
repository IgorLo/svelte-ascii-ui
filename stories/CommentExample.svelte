<script lang="ts">
  import { Comment, Textarea } from '../src/lib';
  import type { Size } from '../src/lib/types';

  let {
    author, time, text, quote, highlighted, size, avatar
  }: {
    author: string;
    time: string;
    text: string;
    quote?: { author?: string; text: string; href?: string };
    highlighted?: boolean;
    size: Size;
    avatar?: string;
  } = $props();

  let replying = $state(false);
</script>

<div class="thread">
  {#if quote?.href === '#source'}
    <Comment id="source" author={quote.author ?? ''} time="13:02" {size}>{quote.text}</Comment>
  {/if}
  <Comment {author} {time} {size} {avatar} {quote} {highlighted}
    fallback={{ initials: author.slice(0, 1), background: '#9fdccd', color: '#21191e' }}
    reply={{ label: replying ? 'Отменить' : 'Ответить', expanded: replying, onclick: () => replying = !replying }}>
    {text}
  </Comment>
  {#if replying}
    <Textarea aria-label="Ответ" placeholder="Напишите ответ" />
  {/if}
</div>

<style>
  .thread { display: grid; gap: 1rem; max-width: 40rem }
</style>
