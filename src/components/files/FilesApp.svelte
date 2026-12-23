<script lang="ts">
  import { onMount } from "svelte";
  import FileList from "./FileList.svelte";
  import HeaderBar from "./HeaderBar.svelte";
  import { HOME, locations } from "./filesystem";
  import NetworkBar from "./NetworkBar.svelte";
  import Sidebar from "./Sidebar.svelte";

  let history = $state<string[]>([HOME]);
  let historyIndex = $state(0);
  let selected = $state<string | null>(null);
  let locationVisible = $state(false);
  let locationDraft = $state("");
  let locationError = $state("");

  const currentPath = $derived(history[historyIndex]);
  const currentLocation = $derived(locations[currentPath] ?? locations[HOME]);

  function finishNavigation() {
    selected = null;
    locationVisible = false;
    locationError = "";
  }

  function navigate(path: string) {
    if (!locations[path]) return;
    if (currentPath === path) {
      locationVisible = false;
      return;
    }

    const next = history.slice(0, historyIndex + 1);
    next.push(path);
    history = next;
    historyIndex = next.length - 1;
    finishNavigation();
  }

  function moveHistory(delta: number) {
    const next = historyIndex + delta;
    if (next < 0 || next >= history.length) return;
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
    if (locations[path]) {
      navigate(path);
      return;
    }
    locationError = "Location not found";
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

  <main class="nautilus-main">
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
  </main>
</div>
