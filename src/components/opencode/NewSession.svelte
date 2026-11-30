<script lang="ts">
  import Composer from "./Composer.svelte";
  import LocationRow from "./LocationRow.svelte";
  import Wordmark from "./Wordmark.svelte";
</script>

<div class="new-session">
  <div class="panel">
    <div class="content">
      <div class="column">
        <Wordmark />

        <div class="prompt">
          <Composer />
          <LocationRow />
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  .new-session {
    display: flex;
    min-height: 0;
    height: 100%;
    padding: 8px;
  }

  .panel {
    position: relative;
    isolation: isolate;
    flex: 1;
    min-height: 0;
    overflow: hidden;
    border-radius: 10px;
    background: var(--oc-bg-base);
    box-shadow: var(--oc-elevation-raised);
  }

  .content {
    position: absolute;
    inset-inline: 0;
    top: 25.375%;
    display: flex;
    justify-content: center;
    padding-inline: 24px;
  }

  .column {
    display: flex;
    width: 100%;
    max-width: 880px;
    flex-direction: column;
  }

  .prompt {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 32px;
  }
</style>
