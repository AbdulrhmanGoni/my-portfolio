<script lang="ts">
  // The OpenCode logotype, taken verbatim from ui/src/components/logo.tsx.
  const letters = [
    { weak: "M18 30H6V18H18V30Z", fill: "var(--oc-icon-base)", stem: "M18 12H6V30H18V12ZM24 36H0V6H24V36Z" },
    { weak: "M48 30H36V18H48V30Z", fill: "var(--oc-icon-base)", stem: "M36 30H48V12H36V30ZM54 36H36V42H30V6H54V36Z" },
    { weak: "M84 24V30H66V24H84Z", fill: "var(--oc-icon-base)", stem: "M84 24H66V30H84V36H60V6H84V24ZM66 18H78V12H66V18Z" },
    { weak: "M108 36H96V18H108V36Z", fill: "var(--oc-icon-base)", stem: "M108 12H96V36H90V6H108V12ZM114 36H108V12H114V36Z" },
    { weak: "M144 30H126V18H144V30Z", fill: "var(--oc-icon-strong)", stem: "M144 12H126V30H144V36H120V6H144V12Z" },
    { weak: "M168 30H156V18H168V30Z", fill: "var(--oc-icon-strong)", stem: "M168 12H156V30H168V12ZM174 36H150V6H174V36Z" },
    { weak: "M198 30H186V18H198V30Z", fill: "var(--oc-icon-strong)", stem: "M198 12H186V30H198V12ZM204 36H180V6H198V0H204V36Z" },
    { weak: "M234 24V30H216V24H234Z", fill: "var(--oc-icon-strong)", stem: "M216 12V18H228V12H216ZM234 24H216V30H234V36H210V6H234V24Z" },
  ];
</script>

<div class="wordmark" aria-hidden="true">
  <svg viewBox="0 0 234 42" fill="none">
    {#each letters as letter}
      <path d={letter.weak} fill="var(--oc-icon-weak)" />
      <path d={letter.stem} fill={letter.fill} />
    {/each}
  </svg>
</div>

<style>
  .wordmark {
    /* The app reserves 720px for the wordmark and draws it at 4/5 of that. */
    width: 80%;
    max-width: 576px;
    margin-inline: auto;
  }

  svg {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
  }
</style>
