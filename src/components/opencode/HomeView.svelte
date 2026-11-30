<script lang="ts">
  import Icon from "./Icon.svelte";
  import ProjectAvatar from "./ProjectAvatar.svelte";
  import { PROJECTS } from "./data";
  import { SESSIONS } from "./sessions";

  let {
    openSession,
    openNewSession,
    openIds = [],
  }: {
    openSession: (id: string) => void;
    openNewSession: () => void;
    openIds?: string[];
  } = $props();

  let selectedProject = $state<string | null>(PROJECTS[0].id);
  let query = $state("");

  const projectName = (id: string) =>
    PROJECTS.find((project) => project.id === id)?.name ?? id;

  const selectedName = $derived(
    selectedProject ? projectName(selectedProject) : null,
  );

  const searchPlaceholder = $derived(
    selectedName ? `Search sessions in ${selectedName}` : "Search sessions",
  );

  const matching = $derived(
    SESSIONS.filter(
      (session) => !selectedProject || session.projectId === selectedProject,
    ).filter((session) =>
      session.title.toLowerCase().includes(query.trim().toLowerCase()),
    ),
  );

  const groups = $derived(
    [
      {
        title: "Today",
        sessions: matching.filter((session) => session.day === 0),
      },
      {
        title: "Yesterday",
        sessions: matching.filter((session) => session.day === 1),
      },
      {
        title:
          matching.some((session) => session.day === 0) ||
          matching.some((session) => session.day === 1)
            ? "Older"
            : "Recent sessions",
        sessions: matching.filter((session) => session.day === 2),
      },
    ].filter((group) => group.sessions.length > 0),
  );
</script>

<div class="home">
  <div class="panel">
    <div class="grid">
      <aside class="projects" aria-label="Projects">
        <div class="projects-header">
          <span class="projects-label">Projects</span>
          <button
            class="icon-button"
            type="button"
            title="Add project"
            aria-label="Add project"
          >
            <Icon name="folder-add-left" />
          </button>
        </div>

        <div class="project-list">
          {#each PROJECTS as project (project.id)}
            <div
              class="project-item"
              class:selected={selectedProject === project.id}
            >
              <button
                class="project-row"
                type="button"
                aria-current={selectedProject === project.id
                  ? "page"
                  : undefined}
                onclick={() =>
                  (selectedProject =
                    selectedProject === project.id ? null : project.id)}
              >
                <ProjectAvatar name={project.name} size={16} />
                <span class="project-label">{project.name}</span>
              </button>
              <span class="row-actions">
                <button
                  class="row-action"
                  type="button"
                  title="More options"
                  aria-label="More options"
                >
                  <Icon name="outline-dots" size={14} />
                </button>
                <button
                  class="row-action"
                  type="button"
                  title="New session"
                  aria-label="New session"
                  onclick={openNewSession}
                >
                  <Icon name="edit" size={14} />
                </button>
              </span>
            </div>
          {/each}
        </div>

        <div class="utility">
          <button class="utility-button" type="button">
            <Icon name="settings-gear" />
            <span>Settings</span>
          </button>
          <a
            class="utility-button"
            href="https://discord.gg/h5TNnkFVNy"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="help" />
            <span>Help</span>
          </a>
        </div>
      </aside>

      <section class="sessions" aria-label="Recent sessions">
        <div class="sessions-header">
          <label class="search">
            <Icon name="magnifying-glass" />
            <input
              type="text"
              bind:value={query}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
            />
          </label>
          <button class="new-session" type="button" onclick={openNewSession}>
            <Icon name="edit" size={14} />
            <span>New session</span>
          </button>
        </div>

        <div class="session-list">
          {#if groups.length === 0}
            <div class="empty">
              <div class="empty-title">Nothing here yet</div>
              <p class="empty-description">Create a session to get started</p>
            </div>
          {:else}
            {#each groups as group (group.title)}
              <div class="group-header">{group.title}</div>
              <div class="group-rows">
                {#each group.sessions as session (session.id)}
                  <button
                    class="session-row"
                    type="button"
                    onclick={() => openSession(session.id)}
                  >
                    {#if openIds.includes(session.id)}
                      <span class="open-marker" aria-hidden="true"></span>
                    {/if}
                    <ProjectAvatar
                      name={projectName(session.projectId)}
                      size={16}
                    />
                    <span class="session-labels">
                      <span class="session-title">{session.title}</span>
                      {#if !selectedProject}
                        <span class="session-project"
                          >{projectName(session.projectId)}</span
                        >
                      {/if}
                      <span class="session-location">
                        <Icon name="outline-worktree" size={14} />
                        <span class="location-text"
                          >{projectName(session.projectId)}</span
                        >
                        <Icon name="branch" size={14} />
                        <span class="location-text">{session.branch}</span>
                      </span>
                    </span>
                  </button>
                {/each}
              </div>
            {/each}
          {/if}
        </div>
      </section>
    </div>
  </div>
</div>

<style>
  .home {
    display: flex;
    height: 100%;
    min-height: 0;
    padding: 8px;
  }

  .panel {
    display: flex;
    min-height: 0;
    flex: 1;
    flex-direction: column;
    overflow: hidden;
    border-radius: 10px;
    background: var(--oc-bg-base);
    box-shadow: var(--oc-elevation-raised);
  }

  .grid {
    display: grid;
    width: 100%;
    max-width: 1056px;
    min-height: 0;
    flex: 1;
    grid-template-columns: 256px minmax(0, 1fr);
    gap: 32px;
    margin: 0 auto;
    padding: 0 24px;
  }

  .projects {
    display: flex;
    min-height: 0;
    min-width: 0;
    flex-direction: column;
    gap: 16px;
    padding-top: 56px;
  }

  .projects-header {
    display: flex;
    height: 28px;
    flex: none;
    align-items: center;
    justify-content: space-between;
    padding-left: 6px;
    padding-right: 12px;
  }

  .projects-label {
    color: var(--oc-text-muted);
    font-size: 13px;
    font-weight: 530;
    line-height: var(--oc-line-height-compact);
    letter-spacing: -0.04px;
  }

  .icon-button {
    display: grid;
    width: 28px;
    height: 28px;
    place-items: center;
    border-radius: 6px;
    color: var(--oc-icon-muted);
  }

  .icon-button:hover {
    background: var(--oc-overlay-hover);
  }

  .project-list {
    display: flex;
    min-height: 0;
    flex: 1;
    flex-direction: column;
    gap: 4px;
    overflow-y: auto;
    padding-right: 12px;
    scrollbar-width: none;
  }

  .project-list::-webkit-scrollbar {
    display: none;
  }

  .project-item {
    position: relative;
    display: flex;
    height: 28px;
    min-width: 0;
    flex: none;
    align-items: center;
    border-radius: 6px;
    background: var(--oc-bg-base);
  }

  .project-item:hover,
  .project-item:focus-within {
    background: var(--oc-bg-layer-03);
  }

  .project-item.selected {
    background: var(--oc-bg-layer-01);
  }

  .project-row {
    display: flex;
    width: 100%;
    height: 100%;
    min-width: 0;
    align-items: center;
    gap: 8px;
    padding: 0 6px;
    border-radius: 6px;
    color: var(--oc-text-muted);
    font-size: 13px;
    font-weight: 440;
    line-height: var(--oc-line-height-compact);
    letter-spacing: -0.04px;
    text-align: left;
  }

  .project-item.selected .project-row {
    color: var(--oc-text-base);
  }

  .project-label {
    min-width: 0;
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .row-actions {
    position: absolute;
    top: 0;
    right: 4px;
    bottom: 0;
    display: flex;
    align-items: center;
    gap: 4px;
    padding-left: 8px;
    opacity: 0;
  }

  .project-item:hover .row-actions,
  .project-item:focus-within .row-actions {
    opacity: 1;
  }

  .row-action {
    display: grid;
    width: 20px;
    height: 20px;
    place-items: center;
    border-radius: 4px;
    color: var(--oc-icon-muted);
  }

  .row-action:hover {
    background: var(--oc-overlay-pressed);
  }

  .utility {
    display: flex;
    flex: none;
    flex-direction: column;
    gap: 4px;
    margin-bottom: 32px;
    padding-right: 12px;
  }

  .utility-button {
    display: flex;
    width: 100%;
    height: 28px;
    min-width: 0;
    align-items: center;
    gap: 8px;
    padding: 0 6px;
    border-radius: 6px;
    color: var(--oc-text-faint);
    font-size: 13px;
    font-weight: 440;
    line-height: var(--oc-line-height-compact);
    letter-spacing: -0.04px;
    text-align: left;
    text-decoration: none;
  }

  .utility-button :global(svg) {
    color: var(--oc-icon-muted);
  }

  .utility-button:hover {
    background: var(--oc-bg-layer-01);
    color: var(--oc-text-base);
  }

  .sessions {
    display: flex;
    min-height: 0;
    min-width: 0;
    flex: 1;
    flex-direction: column;
  }

  .sessions-header {
    position: relative;
    z-index: 20;
    flex: none;
    padding-top: 48px;
    padding-bottom: 12px;
    background: var(--oc-bg-base);
  }

  .search {
    display: flex;
    height: 36px;
    width: 100%;
    align-items: center;
    gap: 8px;
    padding: 4px 8px 4px 12px;
    border-radius: 6px;
    background: color-mix(in srgb, var(--oc-bg-layer-02) 60%, transparent);
    color: var(--oc-icon-muted);
    transition: background-color 120ms ease;
  }

  .search:hover,
  .search:focus-within {
    background: var(--oc-bg-layer-02);
  }

  .search input {
    width: 100%;
    min-width: 0;
    flex: 1;
    padding: 0;
    border: 0;
    outline: none;
    background: transparent;
    color: var(--oc-text-base);
    font-size: 13px;
    font-weight: 440;
    line-height: 20px;
  }

  .search input::placeholder {
    color: var(--oc-text-faint);
  }

  .new-session {
    position: absolute;
    top: 108px;
    right: 0;
    display: inline-flex;
    height: 28px;
    align-items: center;
    gap: 6px;
    padding: 0 8px;
    border-radius: 6px;
    color: var(--oc-text-muted);
    font-size: 13px;
    font-weight: 530;
    line-height: var(--oc-line-height-compact);
    letter-spacing: -0.04px;
  }

  .new-session:hover {
    background: var(--oc-overlay-hover);
    color: var(--oc-text-base);
  }

  .session-list {
    min-height: 0;
    flex: 1;
    overflow-y: auto;
    padding: 12px 0 64px 0;
    scrollbar-width: none;
  }

  .session-list::-webkit-scrollbar {
    display: none;
  }

  .group-header {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    height: 28px;
    align-items: center;
    padding-left: 12px;
    background: var(--oc-bg-base);
    color: var(--oc-text-muted);
    font-size: 13px;
    font-weight: 440;
    line-height: var(--oc-line-height-compact);
    letter-spacing: -0.04px;
  }

  .group-rows {
    display: flex;
    flex-direction: column;
    gap: 1px;
    padding-top: 8px;
    margin-bottom: 24px;
  }

  .session-row {
    position: relative;
    display: flex;
    width: 100%;
    height: 40px;
    min-width: 0;
    flex: none;
    align-items: center;
    gap: 6px;
    padding: 0 12px;
    border-radius: 6px;
    color: var(--oc-text-muted);
    text-align: left;
    transition:
      background-color 120ms ease,
      color 120ms ease;
  }

  .session-row:hover {
    background: var(--oc-overlay-hover);
  }

  .open-marker {
    position: absolute;
    top: 50%;
    left: 4px;
    width: 2px;
    height: 12px;
    border-radius: 2px;
    background: var(--oc-icon-muted);
    transform: translateY(-50%);
  }

  .session-labels {
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 6px;
  }

  .session-title {
    min-width: 0;
    overflow: hidden;
    color: var(--oc-text-base);
    font-size: 13px;
    font-weight: 530;
    line-height: 16px;
    letter-spacing: -0.04px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .session-project {
    min-width: 0;
    flex: 1 1 auto;
    overflow: hidden;
    color: var(--oc-text-muted);
    font-size: 13px;
    font-weight: 440;
    line-height: 16px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .session-location {
    display: flex;
    min-width: 0;
    max-width: 0;
    flex: none;
    align-items: center;
    gap: 6px;
    overflow: hidden;
    opacity: 0;
    white-space: nowrap;
    margin-left: auto;
    transition:
      max-width 120ms ease,
      opacity 120ms ease;
  }

  .session-row:hover .session-location,
  .session-row:focus-within .session-location {
    max-width: 60%;
    opacity: 1;
  }

  .session-location :global(svg) {
    flex: none;
    color: var(--oc-icon-muted);
  }

  .location-text {
    min-width: 0;
    overflow: hidden;
    font-size: 13px;
    font-weight: 440;
    text-overflow: ellipsis;
  }

  .empty {
    display: flex;
    min-height: 100%;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 52px 24px 0;
    text-align: center;
  }

  .empty-title {
    color: var(--oc-text-base);
    font-size: 13px;
    font-weight: 530;
    line-height: var(--oc-line-height-compact);
    letter-spacing: -0.04px;
  }

  .empty-description {
    margin: 0 0 8px;
    color: var(--oc-text-muted);
    font-size: 13px;
    font-weight: 440;
    line-height: 20px;
    letter-spacing: -0.04px;
  }

  .empty-action {
    display: inline-flex;
    height: 28px;
    align-items: center;
    gap: 6px;
    padding: 0 10px;
    border-radius: 6px;
    background: var(--oc-submit-bg);
    color: var(--oc-submit-fg);
    font-size: 13px;
    font-weight: 530;
  }

  @media (max-width: 1023px) {
    .grid {
      max-width: 768px;
      grid-template-columns: minmax(0, 1fr);
      gap: 16px;
      padding: 0 12px;
    }

    .projects {
      padding-top: 0;
    }

    .project-list {
      max-height: 168px;
    }

    .utility {
      flex-direction: row;
      justify-content: space-between;
      gap: 4px;
      margin-bottom: 0;
    }

    .utility-button {
      width: auto;
    }
  }
</style>
