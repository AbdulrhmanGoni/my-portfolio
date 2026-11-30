<script lang="ts">
  import Icon from "./Icon.svelte";
  import ProjectAvatar from "./ProjectAvatar.svelte";

  type Tab = { id: string; title: string; draft: boolean; project: string };

  let {
    tabs,
    active,
    onselect,
    onnewtab,
    onclose,
    onhome,
  }: {
    tabs: Tab[];
    active: string;
    onselect: (id: string) => void;
    onnewtab: () => void;
    onclose: (id: string) => void;
    onhome: () => void;
  } = $props();
</script>

<header class="titlebar">
  <div class="leading">
    <button
      class="action"
      type="button"
      title="OpenCode menu"
      aria-label="OpenCode menu"
    >
      <Icon name="menu" />
    </button>
    <button
      class="action"
      type="button"
      title="Home"
      aria-label="Home"
      onclick={onhome}
    >
      <Icon name="grid-plus" />
    </button>
    <button
      class="action"
      type="button"
      title="Search sessions"
      aria-label="Search sessions"
    >
      <Icon name="magnifying-glass" />
    </button>
  </div>

  <div class="tabs" role="tablist">
    {#each tabs as tab (tab.id)}
      <div class="tab" class:active={tab.id === active}>
        <button
          class="tab-link"
          type="button"
          role="tab"
          aria-selected={tab.id === active}
          aria-current={tab.id === active ? "page" : undefined}
          onclick={() => onselect(tab.id)}
        >
          <span class="tab-icon">
            {#if tab.draft}
              <Icon name="edit" />
            {:else}
              <ProjectAvatar name={tab.project} />
            {/if}
          </span>
          <span class="tab-title">{tab.title}</span>
        </button>
        <button
          class="tab-close"
          type="button"
          tabindex="-1"
          title={`Close ${tab.title}`}
          aria-label={`Close ${tab.title}`}
          onclick={() => onclose(tab.id)}
        >
          <Icon name="close" />
        </button>
      </div>
    {/each}

    <button
      class="new-tab"
      type="button"
      title="New session"
      aria-label="New session"
      onclick={onnewtab}
    >
      <Icon name="plus" />
    </button>
  </div>
</header>

<style>
  .titlebar {
    display: flex;
    height: 36px;
    flex: none;
    flex-direction: row;
    align-items: center;
    gap: 6px;
    padding: 8px 12px 0 8px;
    background: var(--oc-bg-deep);
  }

  .leading {
    display: flex;
    flex: none;
    align-items: center;
    gap: 2px;
  }

  .action {
    display: grid;
    width: 36px;
    height: 28px;
    flex: none;
    place-items: center;
    border-radius: 6px;
    color: var(--oc-icon-muted);
  }

  .action:hover,
  .new-tab:hover {
    background: var(--oc-overlay-hover);
  }

  .tabs {
    display: flex;
    min-width: 0;
    height: 100%;
    flex: 1;
    align-items: center;
    gap: 6px;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .tabs::-webkit-scrollbar {
    display: none;
  }

  .tab {
    --tab-overlay: transparent;

    position: relative;
    display: flex;
    height: 28px;
    max-width: 200px;
    min-width: 0;
    flex: none;
    align-items: center;
    border-radius: 6px;
    background: linear-gradient(var(--tab-overlay), var(--tab-overlay)),
      var(--oc-bg-deep);
    color: var(--oc-text-muted);
    padding-right: 6px;
  }

  .tab:hover,
  .tab:focus-within {
    --tab-overlay: var(--oc-overlay-hover);
  }

  .tab.active {
    --tab-overlay: var(--oc-overlay-pressed);

    color: var(--oc-text-base);
  }

  .tab-link {
    display: flex;
    height: 100%;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 6px;
    padding: 0px 6px;
    color: inherit;
  }

  .tab-icon {
    display: inline-flex;
    flex: none;
    color: var(--oc-icon-muted);
  }

  .tab-title {
    min-width: 0;
    overflow: hidden;
    font-size: 13px;
    line-height: var(--oc-line-height-compact);
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .tab-close {
    display: grid;
    width: 20px;
    height: 20px;
    place-items: center;
    border-radius: 4px;
    color: var(--oc-icon-muted);
    opacity: 0;
    transition: opacity 100ms ease;
  }

  .tab:hover .tab-close,
  .tab:focus-within .tab-close {
    opacity: 1;
  }

  .tab-close:hover {
    background: var(--oc-overlay-pressed);
  }

  .new-tab {
    display: grid;
    width: 24px;
    height: 24px;
    flex: none;
    place-items: center;
    border-radius: 4px;
    color: var(--oc-icon-muted);
  }
</style>
