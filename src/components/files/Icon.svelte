<script lang="ts">
  import { SYMBOLIC_ICONS, type IconName } from "./icons";

  let {
    name,
    size = 16,
    class: className = "",
  }: { name: IconName; size?: number; class?: string } = $props();
</script>

<svg
  class={className}
  width={size}
  height={size}
  viewBox={SYMBOLIC_ICONS[name].viewBox}
  fill="currentColor"
  aria-hidden="true"
>
  {@html SYMBOLIC_ICONS[name].body}
</svg>
