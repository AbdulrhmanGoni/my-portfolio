<script lang="ts">
  import { onMount } from "svelte";
  import Icon from "./Icon.svelte";
  import { portal } from "./portal";
  import type { ModelOption } from "./data";

  let {
    models,
    selected,
    onselect,
    onclose,
  }: {
    models: ModelOption[];
    selected: string;
    onselect: (id: string) => void;
    onclose: () => void;
  } = $props();

  let query = $state("");
  let activeId = $state<string | null>(null);
  let searchEl: HTMLInputElement | undefined = $state();

  const filtered = $derived(
    models.filter((model) =>
      model.name.toLowerCase().includes(query.trim().toLowerCase()),
    ),
  );

  const rows = $derived.by(() => {
    let last = "";
    return filtered.map((model) => {
      const showHeader = model.provider !== last;
      last = model.provider;
      return { model, showHeader };
    });
  });

  onMount(() => searchEl?.focus());

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault();
      onclose();
      return;
    }

    if (
      event.key !== "ArrowDown" &&
      event.key !== "ArrowUp" &&
      event.key !== "Enter"
    )
      return;
    if (filtered.length === 0) return;

    event.preventDefault();
    const index = Math.max(
      0,
      filtered.findIndex((model) => model.id === activeId),
    );

    if (event.key === "ArrowDown")
      activeId = filtered[(index + 1) % filtered.length]!.id;
    else if (event.key === "ArrowUp")
      activeId = filtered[(index - 1 + filtered.length) % filtered.length]!.id;
    else onselect(filtered[index]!.id);
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="dialog-layer" use:portal>
  <div class="backdrop" onclick={onclose}></div>

  <div class="dialog" role="dialog" aria-modal="true" aria-label="Select model">
    <div class="search">
      <div class="field">
        <span class="leading"><Icon name="magnifying-glass" size={16} /></span>
        <input
          bind:this={searchEl}
          bind:value={query}
          placeholder="Search models"
          aria-label="Search models"
          autocomplete="off"
          spellcheck="false"
        />
        <span class="trailing">
          <button
            class="icon-button"
            type="button"
            title="Connect an integration"
            aria-label="Connect an integration"
          >
            <Icon name="plus" size={16} />
          </button>
          <button
            class="icon-button"
            type="button"
            title="Manage models"
            aria-label="Manage models"
          >
            <Icon name="sliders" size={16} />
          </button>
        </span>
      </div>
    </div>

    <div class="results">
      {#each rows as row (row.model.id)}
        {@const model = row.model}
        {#if row.showHeader}
          <div class="section-header">{model.provider}</div>
        {/if}

        <button
          class="row"
          class:active={activeId === model.id}
          type="button"
          role="option"
          aria-selected={selected === model.id}
          onmouseenter={() => (activeId = model.id)}
          onclick={() => onselect(model.id)}
        >
          <span class="check">
            {#if selected === model.id}<Icon name="check" size={16} />{/if}
          </span>
          <span class="name">
            <span class="model-name">{model.name}</span>
            {#if model.free}<span class="tag">Free</span>{/if}
            {#if model.latest}<span class="tag">Latest</span>{/if}
          </span>
        </button>
      {:else}
        <div class="empty">No model results</div>
      {/each}
    </div>
  </div>
</div>

<style>
  .dialog-layer {
    position: fixed;
    inset: 0;
    z-index: 50;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    pointer-events: none;
  }

  .backdrop {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.6);
    pointer-events: auto;
  }

  .dialog {
    --dialog-height: min(calc(100dvh - 96px), 600px);

    position: relative;
    display: flex;
    width: min(calc(100vw - 32px), 680px);
    max-height: var(--dialog-height);
    height: auto;
    flex-direction: column;
    margin-top: calc((100dvh - var(--dialog-height)) / 2);
    overflow: hidden;
    border-radius: 12px;
    background: var(--oc-bg-base);
    box-shadow: var(--oc-elevation-overlay);
    pointer-events: auto;
  }

  .search {
    padding: 6px 6px 0;
  }

  .field {
    display: flex;
    height: 28px;
    align-items: center;
    padding: 0px 2px 8px 0px;
    border-bottom: 0.5px solid var(--oc-border-base);
  }

  .leading {
    display: flex;
    width: 24px;
    flex: none;
    align-items: center;
    padding-left: 8px;
    color: var(--oc-icon-muted);
  }

  input {
    width: 100%;
    min-width: 0;
    height: 100%;
    border: 0;
    outline: 0;
    background: transparent;
    color: var(--oc-text-base);
    font-size: 13px;
    font-weight: 440;
    line-height: 16px;
    letter-spacing: -0.04px;
    padding-left: 6px;
  }

  input::placeholder {
    color: var(--oc-text-faint);
  }

  .trailing {
    display: flex;
    flex: none;
    align-items: center;
    gap: 2px;
  }

  .icon-button {
    display: grid;
    width: 24px;
    height: 24px;
    place-items: center;
    border-radius: 4px;
    color: var(--oc-icon-muted);
  }

  .icon-button:hover {
    background: var(--oc-overlay-hover);
  }

  .results {
    min-height: 0;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 0 6px 6px;
    scrollbar-width: none;
  }

  .results::-webkit-scrollbar {
    display: none;
  }

  .section-header {
    position: sticky;
    top: 0;
    padding: 16px 6px 2px 24px;
    background: var(--oc-bg-base);
    color: var(--oc-text-faint);
    font-size: 12px;
    font-weight: 440;
    line-height: 18px;
  }

  .row {
    display: flex;
    height: 32px;
    flex: none;
    align-items: center;
    gap: 6px;
    border-radius: 6px;
    color: var(--oc-text-base);
    font-size: 13px;
    font-weight: 440;
    line-height: 20px;
    letter-spacing: -0.04px;
    text-align: start;
  }

  .row.active {
    background: var(--oc-overlay-hover);
  }

  .check {
    display: flex;
    width: 16px;
    flex: none;
    align-items: center;
    justify-content: center;
    color: var(--oc-icon-base);
  }

  .name {
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 6px;
  }

  .model-name {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .tag {
    display: inline-flex;
    height: 16px;
    flex: none;
    align-items: center;
    padding: 0 4px;
    border-radius: 2px;
    color: var(--oc-text-muted);
    font-size: 11px;
    font-weight: 530;
    line-height: 1;
  }

  .empty {
    display: grid;
    min-height: 120px;
    place-items: center;
    color: var(--oc-text-muted);
    font-size: 13px;
    font-weight: 440;
  }
</style>
