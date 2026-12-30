const mq = (q) =>
  typeof window !== "undefined" && !!window.matchMedia?.(q).matches;

export const reducedMotion = () => mq("(prefers-reduced-motion: reduce)");
export const finePointer = () => mq("(hover: hover) and (pointer: fine)");

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const pad = (n) => String(n).padStart(2, "0");
