<script lang="ts">
  import { PROJECTS } from "./data";

  let {
    name,
    size = 16,
  }: { name: string; size?: number } = $props();

  const initial = $derived(name.trim().charAt(0).toUpperCase() || "?");
  const background = $derived(
    PROJECTS.find((project) => project.name === name)?.color ?? "#4f6d9e",
  );
</script>

<span
  class="avatar"
  style:width={`${size}px`}
  style:height={`${size}px`}
  style:font-size={size >= 20 ? "12px" : "11px"}
  style:--avatar-color={background}
  aria-hidden="true">{initial}</span
>

<style>
  .avatar {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
    background:
      linear-gradient(
        180deg,
        var(--oc-overlay-pressed) 0%,
        rgba(255, 255, 255, 0) 100%
      ),
      var(--avatar-color);
    box-shadow: inset 0 0 0 0.5px var(--oc-avatar-border);
    color: #fff;
    font-weight: 530;
    line-height: 1;
    text-shadow: 0 0 4px rgba(0, 0, 0, 0.2);
    text-transform: uppercase;
    user-select: none;
  }
</style>
