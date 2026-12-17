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
  {#if loading}<Loader {size} />{:else if icon}<span class="button-icon" aria-hidden="true">{#if typeof icon === 'string'}<Icon name={icon} />{:else}{@render icon()}{/if}</span>{/if}
  <span>{#if children}{@render children()}{:else}{label}{/if}</span>
  {#if iconEnd}<span class="button-icon" aria-hidden="true">{#if typeof iconEnd === 'string'}<Icon name={iconEnd} />{:else}{@render iconEnd()}{/if}</span>{/if}
</button>
<style>.button-icon{display:inline-grid;place-items:center;inline-size:var(--icon-size,18px);block-size:var(--icon-size,18px);flex:none;font-family:var(--art-font);font-variant-east-asian:normal;line-height:1}.button-icon :global(svg){display:block;width:100%;height:100%}
  .aui-button[data-raised][data-variant] {
    --face: var(--text);
    color: var(--bg);
    background: var(--face);
    border-image: none;
  }
  .aui-button[data-raised][data-variant=primary] { --face: var(--accent); }
  .aui-button[data-raised][data-variant=danger] { --face: var(--danger); }
  .aui-button[data-raised]:enabled {
    box-shadow: 0 3px color-mix(in srgb,var(--face) 52%,var(--bg));
  }
  @media (hover:hover) {
    .aui-button[data-raised]:enabled:hover { background: color-mix(in srgb,var(--face) 90%,var(--bg)); }
  }
  .aui-button[data-raised]:enabled:active { transform: translateY(2px); box-shadow: none; }
  .aui-button[data-raised]:focus-visible { outline: 2px solid var(--text); outline-offset: 4px; }
  @media (forced-colors:active) {
    .aui-button[data-raised] { border: 1px solid ButtonText; }
    .aui-button[data-raised]:focus-visible { outline-color: Highlight; }
  }
</style>
