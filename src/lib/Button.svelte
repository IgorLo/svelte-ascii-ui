<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import type { Size } from './types';
  import Loader from './Loader.svelte';
  import Icon from './Icon.svelte';
  import type { IconName } from './icons/pixelarticons';
  let { children,label,icon,iconEnd,size='m',variant='default',loading=false,disabled=false,raised=false,fullWidth=false,type='button',class:className='',...rest }: Omit<HTMLButtonAttributes,'children'> & {children?:Snippet;label?:string;icon?:Snippet|IconName;iconEnd?:Snippet|IconName;size?:Size;variant?:'default'|'primary'|'danger';loading?:boolean;raised?:boolean;fullWidth?:boolean}=$props();
</script>
<button {...rest} {type} disabled={disabled||loading} aria-busy={loading || undefined} class={`aui-button ${className}`} data-size={size} data-variant={variant} data-raised={raised || undefined} style:width={fullWidth?'100%':undefined}>
  {#if loading}<Loader {size} />{:else if icon}<span class="button-icon" style:--icon-size={icon === 'message' ? '16px' : undefined} aria-hidden="true">{#if typeof icon === 'string'}<Icon name={icon} />{:else}{@render icon()}{/if}</span>{/if}
  <span>{#if children}{@render children()}{:else}{label}{/if}</span>
  {#if iconEnd}<span class="button-icon" aria-hidden="true">{#if typeof iconEnd === 'string'}<Icon name={iconEnd} />{:else}{@render iconEnd()}{/if}</span>{/if}
</button>
<style>.button-icon{display:inline-grid;place-items:center;inline-size:var(--icon-size,18px);block-size:var(--icon-size,18px);flex:none;font-family:var(--art-font);font-variant-east-asian:normal;line-height:1}.button-icon :global(svg){display:block;width:100%;height:100%}
  .aui-button[data-raised][data-variant] {
    --face: var(--accent);
    --rim: color-mix(in srgb,var(--muted) 80%,transparent);
    --floor: color-mix(in srgb,var(--rim) 48%,transparent);
    --height: 32px;
    --lift: 2px;
    position: relative;
    isolation: isolate;
    border: 0;
    padding: 0 11px;
    font-size: 13px;
    line-height: 1.35;
    min-height: var(--height);
    background: transparent;
    color: var(--text);
  }
  .aui-button[data-raised][data-size=s] { --height: 26px; padding-inline: 8px; font-size: 12px; }
  .aui-button[data-raised][data-size=l] { --height: 39px; padding-inline: 15px; }
  .aui-button[data-raised]::before {
    content: '';
    position: absolute;
    inset: var(--inset,0) 0;
    z-index: -1;
    pointer-events: none;
    background: var(--face);
  }
  .aui-button[data-raised][data-variant=default]::before {
    --dot: linear-gradient(var(--rim) 0 0);
    --h: repeating-linear-gradient(90deg,var(--rim) 0 3px,transparent 3px 6px);
    --v: repeating-linear-gradient(var(--rim) 0 3px,transparent 3px 6px);
    background: var(--dot) top left/3px 3px, var(--dot) bottom right/3px 3px,
      var(--h) top left/100% 1px, var(--h) bottom left/100% 1px,
      var(--v) left top/1px 100%, var(--v) right top/1px 100%;
    background-repeat: no-repeat;
  }
  .aui-button[data-raised]:is([data-variant=primary],[data-variant=danger]) {
    color: var(--bg);
    --lift: 3px;
    --floor: color-mix(in srgb,var(--face) 47%,var(--bg));
  }
  .aui-button[data-raised]:enabled::before { box-shadow: 0 var(--lift) var(--floor); }
  .aui-button[data-raised][data-variant=danger] {
    --face: var(--danger-fill,#c14e45);
    --floor: color-mix(in srgb,var(--face) 58%,black);
    color: var(--on-danger-fill,#fff);
  }
  @media (pointer:coarse) {
    .aui-button[data-raised][data-variant] {
      --inset: calc((44px - var(--height)) / 2);
      min-height: 44px;
      padding-block: var(--inset);
    }
  }
  @media (hover:hover) {
    .aui-button[data-raised][data-variant=default]:enabled:hover { --rim: var(--accent); color: var(--accent); }
    .aui-button[data-raised]:not([data-variant=danger]):enabled:hover::before { filter: brightness(1.09); }
    .aui-button[data-raised][data-variant=danger]:enabled:hover::before {
      outline: 1px solid currentColor;
      outline-offset: -2px;
    }
  }
  .aui-button[data-raised]:enabled:active { transform: translateY(2px); }
  .aui-button[data-raised]:enabled:active::before { box-shadow: none; }
  .aui-button[data-raised]:focus-visible { outline: 2px solid var(--text); outline-offset: 4px; }
  @media (forced-colors:active) {
    .aui-button[data-raised]::before { border: 1px solid ButtonText; }
    .aui-button[data-raised]:focus-visible { outline-color: Highlight; }
  }
</style>
