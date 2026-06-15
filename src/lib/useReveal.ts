import { useEffect, useRef } from "react";

/**
 * Reveal-on-scroll. rAF + scroll listener with a safety timer, so content is
 * never left invisible even if scroll events never arrive.
 *
 * `safety`/`raf` are declared up front (not as `const` below the synchronous
 * `check()` call) — otherwise an element already in the viewport at mount
 * reveals immediately, runs cleanup(), and hits a temporal-dead-zone on the
 * not-yet-initialised handle.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let done = false;
    let safety = 0;
    let raf = 0;

    const cleanup = () => {
      window.removeEventListener("scroll", check, true);
      window.removeEventListener("resize", check);
      if (safety) window.clearTimeout(safety);
      if (raf) cancelAnimationFrame(raf);
    };
    const reveal = () => {
      if (done) return;
      done = true;
      el.classList.add("in");
      cleanup();
    };
    const check = () => {
      if (done) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (r.top < vh * 0.92 && r.bottom > 0) reveal();
    };

    check();
    if (!done) {
      raf = requestAnimationFrame(() => requestAnimationFrame(check));
      window.addEventListener("scroll", check, true);
      window.addEventListener("resize", check);
      safety = window.setTimeout(reveal, 1400);
    }
    return cleanup;
  }, []);
  return ref;
}
