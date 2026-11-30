<script lang="ts">
  import { onMount } from "svelte";
  import Icon from "./Icon.svelte";
  import ProjectAvatar from "./ProjectAvatar.svelte";
  import { portal } from "./portal";
  import type { ProjectOption } from "./data";

  let {
    projects,
    selectedId,
    onselect,
    onclose,
  }: {
    projects: ProjectOption[];
    selectedId: string;
    onselect: (id: string) => void;
    onclose: () => void;
  } = $props();

  let query = $state("");
  let activeId = $state<string | null>(selectedId);
  let searchEl: HTMLInputElement | undefined = $state();

  const filtered = $derived(
    projects.filter((project) =>
      `${project.name} ${project.directory}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    ),
  );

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
      filtered.findIndex((project) => project.id === activeId),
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

  <div
    class="dialog"
    role="dialog"
    aria-modal="true"
    aria-label="Choose project"
  >
    <div class="search">
      <div class="field">
        <span class="leading"><Icon name="magnifying-glass" size={16} /></span>
        <input
          bind:this={searchEl}
          bind:value={query}
          placeholder="Search projects"
          aria-label="Search projects"
          role="combobox"
          aria-expanded="true"
          autocomplete="off"
          spellcheck="false"
        />
      </div>
      <div class="divider" aria-hidden="true"></div>
    </div>

    <div class="results" role="listbox">
      {#each filtered as project (project.id)}
        <button
          class="row"
          class:active={activeId === project.id}
          type="button"
          role="option"
          aria-selected={selectedId === project.id}
          tabindex="-1"
          onmouseenter={() => (activeId = project.id)}
          onmousedown={(event) => event.preventDefault()}
          onclick={() => onselect(project.id)}
        >
          <span class="main">
            <ProjectAvatar name={project.name} size={16} />
            <span class="text">
              <span class="name">
                <span class="title">{project.name}</span>
              </span>
              <span class="description">{project.directory}</span>
            </span>
          </span>
        </button>
      {:else}
        <div class="empty">No results found</div>
      {/each}

      <div class="action-divider" role="separator"></div>
      <button class="row" type="button" role="option" tabindex="-1">
        <span class="main">
          <Icon name="plus" size={16} />
          <span class="text"><span class="title muted">Add project</span></span>
        </span>
        <span class="keybind"><span>Ctrl</span><span>O</span></span>
      </button>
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
    flex: none;
    padding: 6px 6px 0;
  }

  .field {
    display: flex;
    height: 28px;
    align-items: center;
    padding-right: 6px;
    border-radius: 6px;
  }

  .leading {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    padding-left: 6px;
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
    opacity: 1;
    padding-left: 6px;
  }

  input::placeholder {
    color: var(--oc-text-base);
    opacity: 0.5;
  }

  .divider {
    height: 1px;
    flex: none;
    margin-block: 6px 2px;
    background: var(--oc-border-base);
    transform: scaleY(0.5);
  }

  .results {
    display: flex;
    min-height: 0;
    flex: 1;
    flex-direction: column;
    gap: 2px;
    overflow-y: auto;
    padding: 0 6px 6px;
    scrollbar-width: none;
  }

  .results::-webkit-scrollbar {
    display: none;
  }

  .row {
    display: flex;
    width: 100%;
    height: 32px;
    flex: none;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 0 6px 0 8px;
    border-radius: 6px;
    color: var(--oc-text-base);
    text-align: start;
  }

  .row.active {
    background: var(--oc-overlay-hover);
  }

  .main {
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 8px;
  }

  .text {
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 6px;
  }

  .name {
    display: flex;
    min-width: 0;
    max-width: 55%;
    flex-shrink: 0;
    align-items: center;
    gap: 6px;
  }

  .title {
    min-width: 0;
    overflow: hidden;
    color: var(--oc-text-base);
    font-size: 13px;
    font-weight: 440;
    line-height: 16px;
    letter-spacing: -0.04px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .title.muted {
    color: var(--oc-text-muted);
  }

  .description {
    min-width: 0;
    flex: 1;
    overflow: hidden;
    color: var(--oc-text-faint);
    font-size: 13px;
    font-weight: 440;
    line-height: 16px;
    letter-spacing: -0.04px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .action-divider {
    height: 1px;
    flex: none;
    margin-block: 2px;
    margin-inline: -6px;
    background: var(--oc-border-base);
    transform: scaleY(0.5);
  }

  .keybind {
    display: inline-flex;
    flex: none;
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
    letter-spacing: 0.05px;
    text-transform: uppercase;
  }

  .empty {
    display: grid;
    min-height: 120px;
    place-items: center;
    color: var(--oc-text-muted);
    font-size: 13px;
    font-weight: 440;
    line-height: 16px;
  }
</style>
