<script lang="ts">
  import DropdownSelect from "./DropdownSelect.svelte";
  import Icon from "./Icon.svelte";
  import ModelDialog from "./ModelDialog.svelte";
  import SelectChip from "./SelectChip.svelte";
  import { AGENT_MODES, DEFAULT_MODEL_ID, EFFORTS, MODELS } from "./data";

  let {
    docked = false,
    agent: initialAgent = "plan",
    modelId: initialModelId = DEFAULT_MODEL_ID,
    effort: initialEffort = "high",
  }: {
    docked?: boolean;
    agent?: string;
    modelId?: string;
    effort?: string;
  } = $props();

  let agent = $state(initialAgent);
  let variant = $state(initialEffort);
  let modelId = $state(initialModelId);
  let modelOpen = $state(false);

  const model = $derived(
    MODELS.find((item) => item.id === modelId) ?? MODELS[0]!,
  );
</script>

<form
  class="composer"
  class:docked
  onsubmit={(event) => event.preventDefault()}
>
  <div
    class="editor"
    role="textbox"
    aria-multiline="true"
    aria-label="Ask anything"
    contenteditable="true"
    spellcheck="false"
    data-placeholder="Ask anything, / for commands, @ for context…"
  ></div>

  <div class="toolbar">
    <div class="left">
      <button
        class="add"
        type="button"
        title="Add images and files"
        aria-label="Add images and files"
      >
        <Icon name="plus" size={16} />
      </button>

      <div class="controls">
        <DropdownSelect
          options={AGENT_MODES}
          selected={agent}
          title="Choose agent"
          keybind="Ctrl ."
          fit
          emphasized
          onselect={(id) => (agent = id)}
        />
        <SelectChip
          label={model.name}
          title="Choose model"
          keybind="Ctrl '"
          haspopup="dialog"
          onclick={() => (modelOpen = true)}
        />
        <DropdownSelect
          options={EFFORTS}
          selected={variant}
          title="Choose model variant"
          keybind="Shift Ctrl D"
          onselect={(id) => (variant = id)}
        />
      </div>
    </div>

    <button class="submit" type="button" title="Send" aria-label="Send">
      <Icon name="arrow-up" size={16} />
    </button>
  </div>
</form>

{#if modelOpen}
  <ModelDialog
    models={MODELS}
    selected={modelId}
    onselect={(id) => {
      modelId = id;
      modelOpen = false;
    }}
    onclose={() => (modelOpen = false)}
  />
{/if}

<style>
  .composer {
    display: block;
    width: 100%;
    border-radius: 10px;
    background: var(--oc-bg-layer-01);
    box-shadow: var(--oc-elevation-raised);
  }

  .editor {
    position: relative;
    display: block;
    width: 100%;
    max-height: 180px;
    min-height: 44px;
    overflow-y: auto;
    padding: 16px 16px 8px;
    font-size: 13px;
    font-weight: 440;
    line-height: 20px;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    color: var(--oc-text-base);
    background: transparent;
  }

  .editor:focus {
    outline: none;
  }

  .editor:empty::before {
    content: attr(data-placeholder);
    color: var(--oc-text-faint);
    pointer-events: none;
  }

  .toolbar {
    display: flex;
    height: 44px;
    flex: none;
    align-items: center;
    padding: 0 8px;
  }

  .left {
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    overflow: hidden;
  }

  .add {
    display: grid;
    width: 24px;
    height: 24px;
    flex: none;
    place-items: center;
    border-radius: 4px;
    color: var(--oc-icon-base);
    transition: background-color 120ms ease;
  }

  .add:hover {
    background: var(--oc-overlay-hover);
  }

  .controls {
    display: flex;
    min-width: 0;
    flex: 1;
    align-items: center;
    gap: 2px;
    margin-left: 4px;
    margin-right: 12px;
  }

  .submit {
    display: grid;
    width: 28px;
    height: 28px;
    flex: none;
    place-items: center;
    padding: 6px;
    border-radius: 6px;
    background-image: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.24) 0%,
      rgba(255, 255, 255, 0) 100%
    );
    background-color: var(--oc-submit-bg);
    color: var(--oc-submit-fg);
    text-shadow: 0 0.5px 0.5px rgba(0, 0, 0, 0.3);
    box-shadow:
      0 -0.5px 0 0 rgba(255, 255, 255, 0.3),
      0 0 0 0.5px rgba(255, 255, 255, 0.25),
      0 1px 2px 0 rgba(0, 0, 0, 0.25);
    transition: background-color 120ms ease;
  }

  .submit:hover {
    background-color: #5e5c62;
  }
</style>
