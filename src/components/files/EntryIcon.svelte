<script lang="ts">
  import { ENTRY_ICONS, type EntryIconName } from "./icons";

  let {
    name,
    size = 16,
    hidden = false,
    class: className = "",
  }: {
    name: EntryIconName;
    size?: number;
    hidden?: boolean;
    class?: string;
  } = $props();
</script>

<img
  class={[className, { "is-hidden": hidden }]}
  src={ENTRY_ICONS[name].src}
  srcset={ENTRY_ICONS[name].srcset}
  width={size}
  height={size}
  alt=""
  aria-hidden="true"
  draggable={false}
/>
