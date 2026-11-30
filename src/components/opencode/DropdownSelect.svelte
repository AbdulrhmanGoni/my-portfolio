<script lang="ts">
  import Icon from "./Icon.svelte";
  import SelectChip from "./SelectChip.svelte";
  import { portal } from "./portal";
  import type { SelectOption } from "./data";

  let {
    options,
    selected,
    title,
    keybind = "",
    emphasized = false,
    fit = false,
    onselect,
  }: {
    options: SelectOption[];
    selected: string;
    title: string;
    keybind?: string;
    emphasized?: boolean;
    fit?: boolean;
    onselect: (id: string) => void;
  } = $props();

  let anchor: HTMLElement | undefined = $state();
  let menu: HTMLElement | undefined = $state();
  let open = $state(false);
  let position = $state({ left: 0, top: 0 });

  const currentLabel = $derived(
    options.find((option) => option.id === selected)?.label ?? selected,
  );

  function toggle() {
    if (open) {
      open = false;
      return;
    }

    if (!anchor) return;
    const bounds = anchor.getBoundingClientRect();
    position = { left: bounds.left, top: bounds.top - 6 };
    open = true;
  }

  function handleWindowClick(event: MouseEvent) {
    if (!open) return;
    const target = event.target as Node;
    if (anchor?.contains(target) || menu?.contains(target)) return;
    open = false;
  }

  function handleKeydown(event: KeyboardEvent) {
    if (!open || event.key !== "Escape") return;
    event.preventDefault();
    open = false;
  }
</script>

<svelte:window onclick={handleWindowClick} onkeydown={handleKeydown} />

<span class="anchor" bind:this={anchor}>
  <SelectChip
    label={currentLabel}
    {title}
    {keybind}
    {emphasized}
    expanded={open}
    onclick={toggle}
  />
</span>

{#if open}
  <div
    class="menu"
    class:fit
    bind:this={menu}
    use:portal
    role="menu"
    style:left={`${position.left}px`}
    style:top={`${position.top}px`}
    style:transform="translateY(-100%)"
  >
    {#each options as option (option.id)}
      <button
        class="item"
        class:fit
        class:checked={option.id === selected}
        type="button"
        role="menuitemradio"
        aria-checked={option.id === selected}
        onclick={() => {
          onselect(option.id);
          open = false;
        }}
      >
        <span class="label">{option.label}</span>
        <span class="check"><Icon name="menu-check" size={14} /></span>
      </button>
    {/each}
  </div>
{/if}

<style>
  .anchor {
    display: inline-flex;
    min-width: 0;
    flex: none;
  }

  .menu {
    position: fixed;
    z-index: 60;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    padding: 2px;
    border-radius: 6px;
    background: var(--oc-bg-layer-01);
    box-shadow: var(--oc-elevation-floating);
  }

  .menu.fit {
    min-width: 0;
  }

  .item {
    display: flex;
    height: 28px;
    flex: none;
    align-items: center;
    gap: 8px;
    padding: 0 6px 0 12px;
    border-radius: 4px;
    color: var(--oc-text-base);
    font-size: 13px;
    font-weight: 440;
    line-height: 16px;
    letter-spacing: -0.04px;
    text-align: start;
    text-transform: capitalize;
  }

  .item.fit {
    gap: 24px;
  }

  .item:hover {
    background: var(--oc-overlay-hover);
  }

  .label {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .check {
    display: inline-flex;
    width: 16px;
    height: 16px;
    flex: none;
    align-items: center;
    justify-content: center;
    color: var(--oc-icon-base);
    visibility: hidden;
  }

  .item.checked .check {
    visibility: visible;
  }
</style>
