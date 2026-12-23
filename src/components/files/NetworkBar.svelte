<script lang="ts">
  import Icon from "./Icon.svelte";
</script>

<div class="network-bar">
  <input
    type="text"
    class="server-input"
    aria-label="Server address"
    placeholder="Server address"
  />
  <button type="button" class="network-connect-button action-button">
    Connect
  </button>
  <button type="button" class="icon-button info-button" aria-label="Information">
    <Icon name="info" size={16} />
  </button>
</div>
