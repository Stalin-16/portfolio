import { useEffect, useRef } from "react";
import { finePointer, reducedMotion } from "../../lib/motion";

/**
 * A trailing ring that complements (never replaces) the native cursor.
 * It swells over interactive elements and can show a short label from
 * a `data-cursor` attribute. Mouse/trackpad only, off for reduced motion.
 */
export default function Cursor() {
  const ref = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer() || reducedMotion()) return;
    el.classList.add("is-on");

    let x = -100;
    let y = -100;
    let tx = x;
    let ty = y;
    let raf = 0;

    const loop = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      const t = `translate3d(${x}px, ${y}px, 0)`;
      ringRef.current.style.transform = t;
      labelRef.current.style.transform = t;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.2 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!el.classList.contains("is-visible")) {
        x = tx;
        y = ty;
        el.classList.add("is-visible");
      }
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const over = (e) => {
      const target = e.target.closest?.("a, button, [data-cursor]");
      el.classList.toggle("is-hover", !!target);
      const label = target?.closest("[data-cursor]")?.dataset.cursor || "";
      el.classList.toggle("has-label", !!label);
      if (label && labelRef.current) labelRef.current.firstChild.textContent = label;
    };
    const leave = () => el.classList.remove("is-visible");

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <span ref={ringRef} className="cursor__layer">
        <span className="cursor__ring" />
      </span>
      <span ref={labelRef} className="cursor__layer">
        <span className="cursor__label" />
      </span>
    </div>
  );
}
