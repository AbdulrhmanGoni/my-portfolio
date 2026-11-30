import { reducedMotion } from "./dom";

const scrollBehavior: ScrollBehavior = reducedMotion ? "auto" : "smooth";
const AUTO_SCROLL_INTERVAL = 20_000;

function wireCarousel(carousel: HTMLElement) {
  const track = carousel.querySelector<HTMLElement>(
    "[data-project-carousel-track]",
  );
  const dots = Array.from(
    carousel.querySelectorAll<HTMLButtonElement>("[data-carousel-dot]"),
  );
  const prevButton = carousel.querySelector<HTMLButtonElement>(
    "[data-carousel-prev]",
  );
  const nextButton = carousel.querySelector<HTMLButtonElement>(
    "[data-carousel-next]",
  );

  if (!track || dots.length < 2) return;

  const slideCount = dots.length;
  let activeIndex = 0;
  let scrollFrame = 0;

  const indexAt = (scrollLeft: number) => {
    const width = track.clientWidth;
    if (width <= 0) return 0;
    return Math.min(
      slideCount - 1,
      Math.max(0, Math.round(scrollLeft / width)),
    );
  };

  const setActive = (index: number) => {
    if (index !== activeIndex) {
      activeIndex = index;
      dots.forEach((dot, i) => {
        dot.setAttribute("aria-current", i === index ? "true" : "false");
      });
    }

    if (prevButton) prevButton.disabled = activeIndex === 0;
    if (nextButton) nextButton.disabled = activeIndex === slideCount - 1;
  };

  const goTo = (index: number) => {
    const target = Math.min(slideCount - 1, Math.max(0, index));
    track.scrollTo({
      left: track.clientWidth * target,
      behavior: scrollBehavior,
    });
  };

  let autoScrollTimer: ReturnType<typeof setInterval> | undefined;
  const scheduleAutoScroll = () => {
    if (autoScrollTimer !== undefined) clearInterval(autoScrollTimer);
    autoScrollTimer = setInterval(() => {
      goTo((indexAt(track.scrollLeft) + 1) % slideCount);
    }, AUTO_SCROLL_INTERVAL);
  };

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => goTo(i));
  });

  prevButton?.addEventListener("click", () =>
    goTo(indexAt(track.scrollLeft) - 1),
  );
  nextButton?.addEventListener("click", () =>
    goTo(indexAt(track.scrollLeft) + 1),
  );

  setActive(0);

  track.addEventListener(
    "scroll",
    () => {
      scheduleAutoScroll();
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() =>
        setActive(indexAt(track.scrollLeft)),
      );
    },
    { passive: true },
  );

  track.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    goTo(indexAt(track.scrollLeft) + (event.key === "ArrowRight" ? 1 : -1));
  });

  // Keep the current slide aligned when the terminal window changes width.
  let lastWidth = track.clientWidth;
  const resizeObserver = new ResizeObserver(() => {
    if (track.clientWidth === lastWidth) return;
    lastWidth = track.clientWidth;
    track.scrollTo({ left: track.clientWidth * activeIndex, behavior: "auto" });
  });
  resizeObserver.observe(track);

  scheduleAutoScroll();
}

export function wireProjectCarousels() {
  document
    .querySelectorAll<HTMLElement>("[data-project-carousel]")
    .forEach(wireCarousel);
}
