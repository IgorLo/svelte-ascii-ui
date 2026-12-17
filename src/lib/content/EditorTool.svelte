<script lang="ts">
  import type { IconName } from '../icons/pixelarticons';
  import Icon from '../Icon.svelte';
  let { icon, label, action, pressed, disabled = false, expanded }: {
    icon: IconName; label: string; action: () => void; pressed?: boolean; disabled?: boolean; expanded?: boolean;
  } = $props();
</script>

<button type="button" aria-label={label} title={label} aria-pressed={pressed} aria-expanded={expanded}
  {disabled} onmousedown={(e) => e.preventDefault()} onclick={action}>
  <Icon name={icon} />
</button>

<style>
  button {
    display: grid; place-items: center; flex: none; --icon-size: 16px;
    width: 36px; height: 36px; padding: 0; border: 0; cursor: pointer;
    background: transparent; color: var(--text);
  }
  button:disabled { opacity: .45; cursor: default; }
  button:enabled:hover { background: var(--bg); color: var(--accent); }
  button[aria-pressed=true], button[aria-expanded=true] { background: var(--accent); color: var(--bg); }
  button:focus-visible { outline: 2px solid currentColor; outline-offset: -3px; }
  @media(pointer: coarse) { button { width: 44px; height: 44px; } }
</style>
