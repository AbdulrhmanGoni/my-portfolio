<script lang="ts">
  import { sidebarSections } from "./filesystem";
  import Icon from "./Icon.svelte";

  let {
    currentPath,
    onNavigate,
  }: {
    currentPath: string;
    onNavigate: (path: string) => void;
  } = $props();
</script>

<nav class="nautilus-sidebar" aria-label="Locations">
  <div class="sidebar-header">
    <button type="button" class="icon-button" aria-label="Search files">
      <Icon name="search" size={16} />
    </button>
    <span class="app-name">Files</span>
    <div class="sidebar-app-menu">
      <button type="button" class="icon-button" aria-label="Open app menu">
        <Icon name="menu" size={18} />
      </button>
    </div>
  </div>

  <div class="sidebar-body">
    {#each sidebarSections as section, sectionIndex (section[0].path)}
      {#if sectionIndex > 0}
        <div class="sidebar-divider"></div>
      {/if}
      <div class="sidebar-section">
        {#each section as item (item.path)}
          <button
            type="button"
            class={["sidebar-item", { "is-current": currentPath === item.path }]}
            aria-current={currentPath === item.path ? "location" : undefined}
            onclick={() => onNavigate(item.path)}
          >
            <Icon name={item.icon} size={16} class="sidebar-icon" />
            <span class="sidebar-label">{item.label}</span>
          </button>
        {/each}
      </div>
    {/each}
  </div>
</nav>
