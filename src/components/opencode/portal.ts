// Move a popover/dialog element to the document body so it is not clipped by
// the composer or the desktop window panel.
export function portal(node: HTMLElement) {
  document.body.appendChild(node);

  return {
    destroy() {
      node.remove();
    },
  };
}
