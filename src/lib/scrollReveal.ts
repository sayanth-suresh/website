export const SCROLL_REVEAL_SELECTOR =
  ".fade-up, .fade-up-slow, .reveal-left, .reveal-right, .reveal-zoom, .reveal-tilt, .reveal-tilt-right, .reveal-line";

/**
 * Observes scroll-reveal elements across a page and marks them `.in-view` once visible.
 */
export function observeScrollReveals(threshold = 0.06): () => void {
  if (typeof window === "undefined") return () => {};

  const els = document.querySelectorAll(SCROLL_REVEAL_SELECTOR);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    els.forEach((el) => el.classList.add("in-view"));
    return () => {};
  }

  const safeThreshold = Math.min(Math.max(threshold, 0.01), 0.02);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: safeThreshold, rootMargin: "0px 0px 40px 0px" }
  );

  els.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 40 && rect.bottom > 0) {
      requestAnimationFrame(() => el.classList.add("in-view"));
    } else {
      observer.observe(el);
    }
  });

  return () => observer.disconnect();
}
