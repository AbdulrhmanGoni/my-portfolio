<script lang="ts">
  import { formatModified, formatTrashed } from "./entries";
  import type { Location } from "./filesystem";
  import EntryIcon from "./EntryIcon.svelte";
  import Icon from "./Icon.svelte";

  let {
    location,
    selected,
    onSelect,
    onNavigate,
  }: {
    location: Location;
    selected: string | null;
    onSelect: (name: string | null) => void;
    onNavigate: (path: string) => void | Promise<void>;
  } = $props();

  const trashColumns = $derived(location.columns === "trash");
</script>

{#snippet sortHeader(label: string)}
  <span class="column-label">{label}</span>
{/snippet}

<div class="file-list">
  {#if location.trashBar}
    <div class="trash-bar">
      <button type="button" class="empty-trash-button action-button">
        Empty Trash…
      </button>
    </div>
  {/if}

  {#if location.entries.length > 0}
    <div
      class={["file-table", { "is-trash": trashColumns }]}
      role="grid"
      aria-label="Files"
      tabindex={0}
      onclick={(event) => {
        if (!(event.target as HTMLElement).closest(".file-row")) {
          onSelect(null);
        }
      }}
      onkeydown={(event) => {
        if (event.key === "Escape") onSelect(null);
      }}
    >
      <div class="file-columns" role="row">
        <span class="file-cell name-cell" role="columnheader">
          {@render sortHeader("Name")}
        </span>
        <span class="file-cell size-cell" role="columnheader">
          {@render sortHeader("Size")}
        </span>
        {#if trashColumns}
          <span class="file-cell trashed-cell" role="columnheader">
            {@render sortHeader("Trashed On")}
          </span>
        {:else}
          <span class="file-cell owner-cell" role="columnheader">
            {@render sortHeader("Owner")}
          </span>
          <span class="file-cell modified-cell" role="columnheader">
            {@render sortHeader("Modified")}
          </span>
        {/if}
        <span
          class="file-cell star-cell"
          role="columnheader"
          aria-label="Starred"
        ></span>
      </div>

      <div class="file-rows">
        <div style="height:20px;width:100%"></div>
        {#each location.entries as entry (entry.path ?? entry.name)}
          <div
            class={["file-row", { "is-selected": selected === entry.name }]}
            role="row"
            tabindex={0}
            aria-selected={selected === entry.name ? "true" : "false"}
            onclick={() => onSelect(entry.name)}
            ondblclick={() => {
              if (entry.path) onNavigate(entry.path);
            }}
            onkeydown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                onSelect(entry.name);
                if (entry.path) onNavigate(entry.path);
              }
            }}
          >
            <span class="file-cell name-cell" role="gridcell">
              <EntryIcon
                name={entry.kind}
                size={16}
                hidden={entry.name.startsWith(".")}
                class="file-type-icon"
              />
              <span class="file-name-wrap">
                <span class="file-name">{entry.name}</span>
                {#if entry.detail}
                  <span class="file-detail">{entry.detail}</span>
                {/if}
              </span>
            </span>
            <span class="file-cell size-cell" role="gridcell">
              {entry.size}
            </span>
            {#if trashColumns}
              <span class="file-cell trashed-cell" role="gridcell">
                {formatTrashed(entry.trashed)}
              </span>
            {:else}
              <span class="file-cell owner-cell" role="gridcell">
                {entry.owner}
              </span>
              <span class="file-cell modified-cell" role="gridcell">
                {formatModified(entry.modified)}
              </span>
            {/if}
            <span class="file-cell star-cell" role="gridcell">
              <button
                type="button"
                class="star-button"
                aria-label={`Star ${entry.name}`}
                onclick={(event) => event.stopPropagation()}
              >
                <Icon name="star-outline" size={15} />
              </button>
            </span>
          </div>
        {/each}
      </div>
    </div>
  {:else if location.empty}
    <div class="empty-state">
      <Icon name={location.empty.icon} size={130} class="empty-icon" />
      <h2>{location.empty.title}</h2>
      {#if location.empty.subtitle}
        <p>{location.empty.subtitle}</p>
      {/if}
    </div>
  {/if}
</div>
