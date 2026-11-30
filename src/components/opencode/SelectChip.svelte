<script lang="ts">
  import Icon from "./Icon.svelte";

  let {
    label,
    title,
    keybind = "",
    emphasized = false,
    expanded = false,
    haspopup = "menu",
    onclick,
  }: {
    label: string;
    title: string;
    keybind?: string;
    emphasized?: boolean;
    expanded?: boolean;
    haspopup?: "menu" | "dialog";
    onclick: () => void;
  } = $props();

  const keys = $derived(keybind ? keybind.split(" ") : []);
</script>

<span class="anchor">
  <button
    class="chip"
    class:emphasized
    class:expanded
    type="button"
    aria-label={title}
    aria-haspopup={haspopup}
    aria-expanded={expanded}
    {onclick}
  >
    <span class="label">{label}</span>
    <span class="chevron"><Icon name="chevron-down" size={16} /></span>
  </button>

  <span class="tooltip" role="tooltip">
    <span>{title}</span>
    {#if keys.length > 0}
      <span class="keybind">
        {#each keys as key}<span>{key}</span>{/each}
      </span>
    {/if}
  </span>
</span>

<style>
  .anchor {
    position: relative;
    display: inline-flex;
    min-width: 0;
    flex: none;
  }

  .chip {
    display: inline-flex;
    height: 28px;
    max-width: 220px;
    align-items: center;
    justify-content: flex-start;
    gap: 6px;
    padding: 0 11px;
    border-radius: 6px;
    color: var(--oc-text-muted);
    font-size: 13px;
    font-weight: 440;
    line-height: 20px;
    letter-spacing: -0.04px;
    white-space: nowrap;
    transition: background-color 120ms ease;
  }

  .chip.emphasized {
    color: var(--oc-text-base);
  }

  .chip:hover:not(.expanded) {
    background: var(--oc-overlay-hover);
    color: var(--oc-text-base);
  }

  .chip.expanded {
    background: var(--oc-overlay-pressed);
    color: var(--oc-text-base);
  }

  .label {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    text-transform: capitalize;
    white-space: nowrap;
  }

  .chevron {
    display: inline-flex;
    flex: none;
    margin-inline: -2px -4px;
    color: var(--oc-icon-muted);
  }

  .chip.expanded .chevron {
    color: var(--oc-icon-base);
  }

  .tooltip {
    position: absolute;
    bottom: calc(100% + 8px);
    left: 50%;
    z-index: 1000;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 6px;
    border-radius: 4px;
    background: var(--oc-bg-layer-01);
    box-shadow: var(--oc-elevation-floating);
    color: var(--oc-text-base);
    font-size: 11px;
    font-weight: 530;
    line-height: 12px;
    letter-spacing: 0.05px;
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    transform: translateX(-50%);
    transition: opacity 120ms ease;
  }

  .anchor:hover .tooltip,
  .anchor:focus-within .tooltip {
    opacity: 1;
    transition-delay: 600ms;
  }

  .keybind {
    display: inline-flex;
    align-items: center;
    gap: 2px;
  }

  .keybind span {
    display: inline-flex;
    min-width: 14px;
    height: 14px;
    align-items: center;
    justify-content: center;
    padding-inline: 4px;
    border-radius: 2px;
    background: var(--oc-bg-layer-03);
    color: var(--oc-text-muted);
    font-size: 11px;
    font-weight: 530;
    line-height: 1;
    text-transform: uppercase;
  }
</style>
