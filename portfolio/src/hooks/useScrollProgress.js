import { useEffect } from "react";
import { subscribeScroll } from "../lib/scroll";
import { clamp } from "../lib/motion";

/**
 * Writes the element's scroll progress (0 → 1) into a CSS custom property,
 * so styling can react to scroll without React re-renders.
 *
 * `start` / `end` are viewport fractions: progress is 0 when the element's
 * top reaches `start * vh` and 1 when its bottom reaches `end * vh`.
 */
export function useScrollProgress(ref, { start = 1, end = 0, name = "--p" } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return subscribeScroll(() => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = r.height + (start - end) * vh;
      const p = total > 0 ? clamp((start * vh - r.top) / total) : 0;
      el.style.setProperty(name, p.toFixed(4));
    });
  }, [ref, start, end, name]);
}
