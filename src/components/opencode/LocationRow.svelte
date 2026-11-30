<script lang="ts">
  import Icon from "./Icon.svelte";
  import ProjectAvatar from "./ProjectAvatar.svelte";
  import ProjectsDialog from "./ProjectsDialog.svelte";
  import { PROJECTS, type ProjectOption } from "./data";

  let selected = $state<ProjectOption>(PROJECTS[0]!);
  let projectsOpen = $state(false);
</script>

<div class="location">
  <div class="left">
    <button
      class="trigger project"
      type="button"
      title="Choose project"
      aria-haspopup="dialog"
      onclick={() => (projectsOpen = true)}
    >
      <ProjectAvatar name={selected.name} size={16} />
      <span class="name">{selected.name}</span>
      <span class="chevron"><Icon name="chevron-down" size={16} /></span>
    </button>

    <button class="trigger" type="button" title="Choose worktree">
      <span class="branch-icon"><Icon name="branch" size={16} /></span>
      <span class="name">main</span>
      <span class="chevron"><Icon name="chevron-down" size={16} /></span>
    </button>
  </div>

  <span class="path" title={selected.directory}>{selected.directory}</span>
</div>

{#if projectsOpen}
  <ProjectsDialog
    projects={PROJECTS}
    selectedId={selected.id}
    onselect={(id) => {
      selected = PROJECTS.find((project) => project.id === id) ?? PROJECTS[0]!;
      projectsOpen = false;
    }}
    onclose={() => (projectsOpen = false)}
  />
{/if}

<style>
  .location {
    display: flex;
    min-width: 0;
    min-height: 36px;
    align-items: center;
    gap: 12px;
    padding-inline: 8px 6px;
    font-size: 13px;
    font-weight: 440;
    line-height: var(--oc-line-height-compact);
    letter-spacing: -0.04px;
  }

  .left {
    display: flex;
    min-width: 0;
    max-width: 100%;
    flex-wrap: wrap;
    align-items: center;
    gap: 0;
    padding-block: 6px;
  }

  .trigger {
    display: inline-flex;
    height: 28px;
    max-width: 100%;
    align-items: center;
    gap: 6px;
    padding: 0 8px 0 6px;
    border-radius: 4px;
    color: var(--oc-text-muted);
    text-align: start;
    white-space: nowrap;
    transition:
      background-color 120ms ease,
      color 120ms ease;
  }

  .trigger:hover {
    background: var(--oc-overlay-hover);
    color: var(--oc-text-base);
  }

  .name {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .branch-icon,
  .chevron {
    display: inline-flex;
    flex: none;
    color: var(--oc-icon-muted);
  }

  .branch-icon {
    margin-left: -2px;
  }

  .chevron {
    margin-inline: -4px -6px;
  }

  .path {
    min-width: 0;
    margin-left: auto;
    overflow: hidden;
    color: var(--oc-text-muted);
    text-align: end;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
