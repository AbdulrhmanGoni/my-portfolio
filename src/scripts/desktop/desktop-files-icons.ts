// Desktop files icons are decorative: they can be selected but never opened,
// so this only manages the highlight. A pointerdown anywhere on the desktop —
// including on a window or the wallpaper — clears the selection.

export function wireDesktopFilesIcons() {
  const desktop = document.querySelector<HTMLElement>("[data-desktop]");
  const iconList = document.querySelector<HTMLElement>(
    "[data-desktop-files-icons]",
  );
  if (!desktop || !iconList) return;

  let selected: HTMLElement | null = null;

  const select = (next: HTMLElement | null) => {
    if (next === selected) return;
    selected?.classList.remove("is-selected");
    selected = next;
    selected?.classList.add("is-selected");
  };

  desktop.addEventListener("pointerdown", (event) => {
    const target = event.target;
    const item =
      target instanceof Element
        ? target.closest<HTMLElement>("[data-desktop-files-icon]")
        : null;

    select(item && iconList.contains(item) ? item : null);
  });
}
