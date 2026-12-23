<script lang="ts">
  import { onMount } from "svelte";
  import FileList from "./FileList.svelte";
  import HeaderBar from "./HeaderBar.svelte";
  import {
    ensureLocation,
    HOME,
    isLazyLocation,
    locations,
  } from "./filesystem";
  import NetworkBar from "./NetworkBar.svelte";
  import Sidebar from "./Sidebar.svelte";

  let history = $state<string[]>([HOME]);
  let historyIndex = $state(0);
  let selected = $state<string | null>(null);
  let locationVisible = $state(false);
  let locationDraft = $state("");
  let locationError = $state("");
  let pendingPath = $state<string | null>(null);
  let loadError = $state("");
  let navigationRequest = 0;

  const currentPath = $derived(history[historyIndex]);
  const currentLocation = $derived(locations[currentPath] ?? locations[HOME]);

  function finishNavigation() {
    selected = null;
    locationVisible = false;
    locationError = "";
    loadError = "";
  }

  function commitNavigation(path: string) {
    const next = history.slice(0, historyIndex + 1);
    next.push(path);
    history = next;
    historyIndex = next.length - 1;
    finishNavigation();
  }

  async function navigate(path: string) {
    const request = ++navigationRequest;
    pendingPath = null;
    loadError = "";
    locationError = "";

    if (currentPath === path) {
      locationVisible = false;
      return;
    }

    if (locations[path]) {
      commitNavigation(path);
      return;
    }

    if (!isLazyLocation(path)) {
      const message = "Location not found";
      if (locationVisible) locationError = message;
      else loadError = message;
      return;
    }

    pendingPath = path;
    try {
      const exists = await ensureLocation(path);
      if (request !== navigationRequest) return;
      if (!exists) {
        const message = "Location not found";
        if (locationVisible) locationError = message;
        else loadError = message;
        return;
      }
      commitNavigation(path);
    } catch {
      if (request !== navigationRequest) return;
      const message = "Couldn't load folder";
      if (locationVisible) locationError = message;
      else loadError = message;
    } finally {
      if (request === navigationRequest) pendingPath = null;
    }
  }

  function moveHistory(delta: number) {
    const next = historyIndex + delta;
    if (next < 0 || next >= history.length) return;
    navigationRequest += 1;
    pendingPath = null;
    historyIndex = next;
    finishNavigation();
  }

  function revealLocation() {
    locationDraft = currentPath;
    locationError = "";
    locationVisible = true;
  }

  function submitLocation() {
    const typed = locationDraft.trim();
    const path = typed === "~" || typed === "~/" ? HOME : typed;
    void navigate(path);
  }

  function handleKeyDown(event: KeyboardEvent) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "l") {
      event.preventDefault();
      revealLocation();
      return;
    }
    if (event.altKey && event.key === "ArrowLeft") {
      event.preventDefault();
      moveHistory(-1);
      return;
    }
    if (event.altKey && event.key === "ArrowRight") {
      event.preventDefault();
      moveHistory(1);
      return;
    }
    if (event.key === "Escape" && locationVisible) {
      locationVisible = false;
    }
  }

  onMount(() => {
    if (window.parent !== window) {
      window.parent.postMessage("embedded-app-ready", window.location.origin);
    }
  });
</script>

<svelte:window onkeydown={handleKeyDown} />

<div class="nautilus">
  <Sidebar currentPath={currentPath} onNavigate={navigate} />

  <main class="nautilus-main" aria-busy={pendingPath !== null}>
    <HeaderBar
      path={currentPath}
      canBack={historyIndex > 0}
      canForward={historyIndex < history.length - 1}
      onBack={() => moveHistory(-1)}
      onForward={() => moveHistory(1)}
      onNavigate={navigate}
      locationVisible={locationVisible}
      locationDraft={locationDraft}
      locationError={locationError}
      onLocationInput={(value) => {
        locationDraft = value;
        locationError = "";
      }}
      onSubmitLocation={submitLocation}
      onCancelLocation={() => (locationVisible = false)}
    />

    <FileList
      location={currentLocation}
      selected={selected}
      onSelect={(name) => (selected = name)}
      onNavigate={navigate}
    />

    {#if currentLocation.networkBar}
      <NetworkBar />
    {/if}

    {#if pendingPath}
      <div class="file-status" role="status">Loading…</div>
    {:else if loadError}
      <div class="file-status is-error" role="status">{loadError}</div>
    {/if}
  </main>
</div>
