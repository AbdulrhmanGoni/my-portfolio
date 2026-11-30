<script lang="ts">
  import { onMount } from "svelte";
  import HomeView from "./HomeView.svelte";
  import NewSession from "./NewSession.svelte";
  import SessionView from "./SessionView.svelte";
  import Titlebar from "./Titlebar.svelte";
  import { PROJECTS } from "./data";
  import { SESSIONS } from "./sessions";

  let active = $state("home");

  const tabs = $state<
    { id: string; title: string; draft: boolean; project: string }[]
  >([]);

  const projectName = (id: string) =>
    PROJECTS.find((project) => project.id === id)?.name ?? PROJECTS[0].name;

  let draftCount = 0;
  let previousActive = $state<string | null>(null);

  function newTab() {
    const id = `new-session-${++draftCount}`;
    tabs.push({
      id,
      title: "New session",
      draft: true,
      project: PROJECTS[0].name,
    });
    active = id;
  }

  function closeTab(id: string) {
    const index = tabs.findIndex((tab) => tab.id === id);
    if (index === -1) return;

    tabs.splice(index, 1);

    if (active === id) {
      const neighbor = tabs[index] ?? tabs[index - 1];
      active = neighbor?.id ?? "home";
    }
  }

  function toggleHome() {
    if (active === "home") {
      if (previousActive && tabs.some((tab) => tab.id === previousActive)) {
        active = previousActive;
      }
      return;
    }

    previousActive = active;
    active = "home";
  }

  function openSession(id: string) {
    if (!tabs.some((tab) => tab.id === id)) {
      const found = SESSIONS.find((item) => item.id === id);
      if (!found) return;
      tabs.push({
        id: found.id,
        title: found.title,
        draft: false,
        project: projectName(found.projectId),
      });
    }
    active = id;
  }

  const session = $derived(SESSIONS.find((item) => item.id === active));

  onMount(() => {
    // Tell the desktop window that the embedded app has mounted. Keep the
    // message in sync with src/scripts/windows/embedded-app.ts.
    if (window.parent !== window) {
      window.parent.postMessage("embedded-app-ready", window.location.origin);
    }
  });
</script>

<div class="shell">
  <Titlebar
    {tabs}
    {active}
    onselect={(id) => (active = id)}
    onnewtab={newTab}
    onclose={closeTab}
    onhome={toggleHome}
  />
  <main>
    {#if active === "home"}
      <HomeView
        {openSession}
        openNewSession={newTab}
        openIds={tabs.filter((tab) => !tab.draft).map((tab) => tab.id)}
      />
    {:else if session}
      <SessionView {session} />
    {:else}
      <NewSession />
    {/if}
  </main>
</div>

<style>
  .shell {
    display: flex;
    width: 100%;
    height: 100dvh;
    flex-direction: column;
    overflow: hidden;
    background: var(--oc-bg-deep);
    user-select: none;
  }

  main {
    display: flex;
    min-height: 0;
    min-width: 0;
    flex: 1;
    flex-direction: column;
    overflow: hidden;
  }

  main :global([contenteditable="true"]) {
    user-select: text;
  }
</style>
