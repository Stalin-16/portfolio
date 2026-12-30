import { useCallback, useState } from "react";
import { flushSync } from "react-dom";
import { reducedMotion } from "../lib/motion";

const read = () =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

export function useTheme() {
  const [theme, setTheme] = useState(read);

  const toggle = useCallback(
    (event) => {
      const next = theme === "dark" ? "light" : "dark";
      const apply = () => {
        document.documentElement.dataset.theme = next;
        flushSync(() => setTheme(next));
        try {
          localStorage.setItem("theme", next);
        } catch {
          /* storage unavailable — theme still applies for this visit */
        }
      };

      // Circular reveal from the toggle where View Transitions are supported.
      if (document.startViewTransition && !reducedMotion()) {
        const root = document.documentElement.style;
        root.setProperty("--vt-x", `${event?.clientX ?? window.innerWidth - 60}px`);
        root.setProperty("--vt-y", `${event?.clientY ?? 40}px`);
        document.startViewTransition(apply);
      } else {
        apply();
      }
    },
    [theme],
  );

  return [theme, toggle];
}
