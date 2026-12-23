<script lang="ts">
  import { HOME, locations } from "./filesystem";
  import Icon from "./Icon.svelte";

  type Crumb = { label: string; path: string; current: boolean };

  let {
    path,
    canBack,
    canForward,
    onBack,
    onForward,
    onNavigate,
    locationVisible,
    locationDraft,
    locationError,
    onLocationInput,
    onSubmitLocation,
    onCancelLocation,
  }: {
    path: string;
    canBack: boolean;
    canForward: boolean;
    onBack: () => void;
    onForward: () => void;
    onNavigate: (path: string) => void | Promise<void>;
    locationVisible: boolean;
    locationDraft: string;
    locationError: string;
    onLocationInput: (value: string) => void;
    onSubmitLocation: () => void;
    onCancelLocation: () => void;
  } = $props();

  const crumbs = $derived.by((): Crumb[] => {
    if (!path.startsWith("/")) {
      return [{ label: locations[path]?.label ?? path, path, current: true }];
    }
    if (path === HOME) {
      return [{ label: "Home", path: HOME, current: true }];
    }

    const rest = path.slice(HOME.length).split("/").filter(Boolean);
    const list: Crumb[] = [{ label: "Home", path: HOME, current: false }];
    let current = HOME;
    for (const segment of rest) {
      current = `${current}/${segment}`;
      list.push({
        label: locations[current]?.label ?? segment,
        path: current,
        current: false,
      });
    }
    list[list.length - 1].current = true;
    return list;
  });

  function focusInput(node: HTMLInputElement) {
    node.focus();
  }
</script>

<header class="nautilus-header">
  <div class="header-nav">
    <button
      type="button"
      class="icon-button nav-button"
      aria-label="Back"
      disabled={!canBack}
      onclick={onBack}
    >
      <Icon name="back" size={18} />
    </button>
    <button
      type="button"
      class="icon-button nav-button"
      aria-label="Forward"
      disabled={!canForward}
      onclick={onForward}
    >
      <Icon name="forward" size={18} />
    </button>
  </div>

  <div class="header-center">
    {#if locationVisible}
      <form
        class="location-form"
        onsubmit={(event) => {
          event.preventDefault();
          onSubmitLocation();
        }}
      >
        <input
          class="location-input"
          type="text"
          aria-label="Location"
          value={locationDraft}
          oninput={(event) => onLocationInput(event.currentTarget.value)}
          onkeydown={(event) => {
            if (event.key === "Escape") onCancelLocation();
          }}
          {@attach focusInput}
        />
        {#if locationError}
          <span class="location-error" role="status">{locationError}</span>
        {/if}
      </form>
    {:else}
      <div class="path-bar">
        <Icon
          name={locations[path]?.icon ?? "folder"}
          size={16}
          class="path-icon"
        />
        <div class="crumbs">
          {#each crumbs as crumb, index (crumb.path)}
            {#if index > 0}
              <span class="crumb-separator" aria-hidden="true">›</span>
            {/if}
            <button
              type="button"
              class={["crumb", { current: crumb.current }]}
              disabled={crumb.current}
              onclick={() => onNavigate(crumb.path)}
            >
              {crumb.label}
            </button>
          {/each}
        </div>
        <button
          type="button"
          class="icon-button path-kebab"
          aria-label="Open location menu"
        >
          <Icon name="kebab" size={16} />
        </button>
      </div>
    {/if}
  </div>

  <div class="header-right">
    <button type="button" class="icon-button" aria-label="Search files">
      <Icon name="folder-search" size={16} />
    </button>
    <div class="view-switcher">
      <button type="button" class="icon-button" aria-label="Switch view">
        <Icon name="view-grid" size={16} />
      </button>
      <button
        type="button"
        class="icon-button view-chevron"
        aria-label="Open view menu"
      >
        <Icon name="chevron-down" size={12} />
      </button>
    </div>
  </div>
</header>
