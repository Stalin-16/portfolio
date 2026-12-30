import { reducedMotion } from "./motion";

/**
 * Section navigation with a "peek": the target section stops a little below
 * the top of the viewport so a sliver (~8%) of the previous section stays
 * visible above it, giving a layered, stacked feel instead of a hard cut.
 *
 * Uses its own eased rAF animation (consistent across browsers), cancels
 * itself the moment the user scrolls, and tells listeners when it's done.
 */

const PEEK_RATIO = 0.08;
const PEEK_MIN = 56;
const PEEK_MAX = 120;

export const peekOffset = () =>
  Math.round(Math.min(PEEK_MAX, Math.max(PEEK_MIN, window.innerHeight * PEEK_RATIO)));

let active = null;

export const isAutoScrolling = () => active !== null;

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function jump(y) {
  // "instant" overrides the CSS `scroll-behavior: smooth` for each frame.
  window.scrollTo({ top: y, behavior: "instant" });
}

function finish(cancelled = false) {
  if (!active) return;
  const { cleanup } = active;
  active = null;
  cleanup();
  window.dispatchEvent(new CustomEvent("autoscroll:end", { detail: { cancelled } }));
}

/** Where a section should land: its top, minus the peek (the hero goes to 0). */
export function targetFor(el) {
  if (!el) return 0;
  if (el.id === "top") return 0;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const y = el.getBoundingClientRect().top + window.scrollY - peekOffset();
  return Math.max(0, Math.min(max, Math.round(y)));
}

export function scrollToSection(el, { delay = 0 } = {}) {
  if (active) finish(true);

  const from = window.scrollY;
  const to = targetFor(el);
  const distance = to - from;

  window.dispatchEvent(new CustomEvent("autoscroll:start", { detail: { direction: Math.sign(distance) } }));

  if (reducedMotion() || Math.abs(distance) < 2) {
    jump(to);
    active = { cleanup: () => {} };
    finish();
    return;
  }

  // Longer trips take a little longer, within comfortable bounds.
  const duration = Math.min(1400, Math.max(650, 420 + Math.abs(distance) * 0.18));
  // Progress advances by real time, but never more than ~2 frames per tick:
  // if the main thread stalls, the motion pauses briefly instead of leaping.
  const MAX_TICK = 34;
  let elapsed = -delay;
  let prev = performance.now();
  let raf = 0;

  // Any deliberate user scroll input takes over immediately.
  const cancel = () => finish(true);
  const keys = (e) => {
    if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) cancel();
  };
  window.addEventListener("wheel", cancel, { passive: true });
  window.addEventListener("touchstart", cancel, { passive: true });
  window.addEventListener("keydown", keys);

  active = {
    cleanup: () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("keydown", keys);
    },
  };

  const step = (now) => {
    if (!active) return;
    elapsed += Math.min(MAX_TICK, now - prev);
    prev = now;
    if (elapsed < 0) {
      raf = requestAnimationFrame(step);
      return;
    }
    const t = Math.min(1, elapsed / duration);
    // Re-measure the destination each frame: lazy layout (fonts, images)
    // above the target can shift it while we travel.
    const dest = targetFor(el);
    jump(from + (dest - from) * ease(t));
    if (t < 1) raf = requestAnimationFrame(step);
    else finish();
  };
  raf = requestAnimationFrame(step);
}
