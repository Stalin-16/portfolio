import { useEffect, useRef } from "react";
import { reducedMotion } from "../lib/motion";
import "../styles/ticker.css";

const WORDS = [
  "Java",
  "Spring Boot",
  "Apache Kafka",
  "PostgreSQL",
  "Microservices",
  "Redis",
  "Docker",
  "AWS",
  "REST APIs",
  "OAuth2 · JWT",
  "Spring Batch",
  "React.js",
];

/** Scroll-reactive marquee: speeds up with scroll velocity and follows scroll direction. */
export default function Ticker() {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reducedMotion()) return;
    let x = 0;
    let dir = -1;
    let vel = 0;
    let lastY = window.scrollY;
    let half = track.scrollWidth / 2;
    let raf = 0;
    let running = false;

    const onScroll = () => {
      const y = window.scrollY;
      const d = y - lastY;
      lastY = y;
      if (d !== 0) dir = d > 0 ? -1 : 1;
      vel = Math.min(22, vel + Math.abs(d) * 0.12);
    };
    const loop = () => {
      x += dir * (0.55 + vel);
      vel *= 0.92;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      track.style.transform = `translate3d(${x}px,0,0) skewX(${(-dir * vel * 0.35).toFixed(2)}deg)`;
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) {
        running = true;
        raf = requestAnimationFrame(loop);
      } else if (!e.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(track.parentElement);
    const onResize = () => (half = track.scrollWidth / 2);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const row = WORDS.map((w, i) => (
    <span key={i} className={`ticker__item ${i % 3 === 1 ? "is-outline" : ""}`}>
      {w}
      <span className="ticker__sep">✶</span>
    </span>
  ));

  return (
    <div className="ticker-clip" aria-hidden="true">
      <div className="ticker">
        <div ref={trackRef} className="ticker__track">
          {row}
          {row}
        </div>
      </div>
    </div>
  );
}
