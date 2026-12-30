import { useEffect, useRef } from "react";
import { reducedMotion } from "../../lib/motion";

const LANES = 3;
const LANE_SPEED = [48, 66, 38]; // px/s — constant per partition, so messages never overlap
const KEYS = ["txn", "order", "recon", "audit", "sync", "event"];
const MSG_W = 74;
const MSG_H = 18;

/**
 * A miniature, live Kafka topic: three partitions of messages streaming
 * toward a consumer. Hovering lights up nearby records. It pauses when
 * off-screen or in a background tab, and renders a still frame for reduced motion.
 */
export default function StreamBand() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    const still = reducedMotion();
    let w = 0;
    let h = 0;
    let colors = {};
    let msgs = [];
    let offset = 1024;
    let running = false;
    let visible = false;
    let raf = 0;
    let last = 0;
    const pointer = { x: -1e4, y: -1e4 };

    const readColors = () => {
      const cs = getComputedStyle(canvas);
      const v = (n) => cs.getPropertyValue(n).trim();
      colors = { ink: v("--ink"), ink3: v("--ink-3"), line: v("--line"), accent: v("--accent"), bg: v("--bg") };
    };
    const laneY = (i) => (h * (i + 1)) / (LANES + 1);
    const make = (lane, x) => ({ lane, x, key: KEYS[(offset + lane) % KEYS.length], off: offset++ });

    const seed = () => {
      msgs = [];
      for (let l = 0; l < LANES; l++) {
        let x = -MSG_W + Math.random() * 80;
        while (x < w) {
          msgs.push(make(l, x));
          x += MSG_W + 40 + Math.random() * 150;
        }
      }
    };

    const rect = (x, y, rw, rh) => {
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, rw, rh, 2);
      else ctx.rect(x, y, rw, rh);
    };

    const draw = (dt) => {
      const cx = w * 0.8;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '500 9px "Martian Mono", ui-monospace, monospace';
      ctx.textBaseline = "middle";

      // partitions
      for (let l = 0; l < LANES; l++) {
        const y = laneY(l);
        ctx.strokeStyle = colors.line;
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 5]);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // consumer
      ctx.strokeStyle = colors.accent;
      ctx.beginPath();
      ctx.moveTo(cx, 4);
      ctx.lineTo(cx, h - 4);
      ctx.stroke();

      // records
      for (const m of msgs) {
        m.x += LANE_SPEED[m.lane] * dt;
        const y = laneY(m.lane);
        const mx = m.x + MSG_W / 2;
        const hot = Math.abs(pointer.x - mx) < 90 && Math.abs(pointer.y - y) < 34;
        const consumed = m.x > cx;
        rect(m.x, y - MSG_H / 2, MSG_W, MSG_H);
        if (hot) {
          ctx.fillStyle = colors.accent;
          ctx.fill();
        } else if (!consumed) {
          ctx.fillStyle = colors.ink;
          ctx.fill();
        } else {
          ctx.fillStyle = colors.bg;
          ctx.fill();
          ctx.strokeStyle = colors.ink3;
          ctx.stroke();
        }
        ctx.fillStyle = hot || !consumed ? colors.bg : colors.ink3;
        ctx.fillText(`${m.key}@${m.off}`, m.x + 7, y + 0.5);
      }

      // recycle records that left the stage to the back of their partition
      for (const m of msgs) {
        if (m.x > w + 10) {
          const laneMin = Math.min(...msgs.filter((o) => o.lane === m.lane).map((o) => o.x));
          Object.assign(m, make(m.lane, Math.min(laneMin, 0) - MSG_W - 40 - Math.random() * 150));
        }
      }
    };

    const tick = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      draw(dt);
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (running || still || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readColors();
      seed();
      draw(0);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const mo = new MutationObserver(() => {
      readColors();
      if (!running) draw(0);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const host = canvas.parentElement;
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      if (!running) draw(0);
    };
    const onLeave = () => {
      pointer.x = pointer.y = -1e4;
      if (!running) draw(0);
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    document.fonts?.ready.then(() => !running && draw(0));

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div className="stream">
      <div className="stream__head mono">
        <span>
          <i className="stream__live" aria-hidden="true" /> topic: career.events
        </span>
        <span className="stream__hint">hover to inspect records</span>
        <span>consumer → you</span>
      </div>
      <canvas
        ref={canvasRef}
        className="stream__canvas"
        role="img"
        aria-label="Animated illustration of messages flowing through three Kafka partitions toward a consumer."
      />
    </div>
  );
}
