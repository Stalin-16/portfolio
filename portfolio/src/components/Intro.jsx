import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/content";
import "../styles/intro.css";

// A nod to the Spring Boot startup log — plays once per session.
const LOG = [
  ["INFO", "Starting PortfolioApplication"],
  ["INFO", `Active profile: "${PROFILE.role.toLowerCase().replace(" ", "-")}"`],
  ["INFO", "Kafka consumer subscribed to [career.events]"],
  ["INFO", "HikariPool-1 — PostgreSQL connection ready"],
  ["INFO", "Started PortfolioApplication — welcome"],
];

const DURATION = 1500;

export default function Intro({ onLeave, onDone }) {
  const [count, setCount] = useState(0);
  const [lines, setLines] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const finished = useRef(false);
  const cb = useRef({ onLeave, onDone });

  useEffect(() => {
    cb.current = { onLeave, onDone };
  }, [onLeave, onDone]);

  useEffect(() => {
    document.documentElement.classList.add("no-scroll");
    const timers = [];
    let raf = 0;
    const t0 = performance.now();

    const finish = () => {
      if (finished.current) return;
      finished.current = true;
      cancelAnimationFrame(raf);
      setCount(100);
      setLines(LOG.length);
      setLeaving(true);
      cb.current.onLeave?.();
      document.documentElement.classList.remove("no-scroll");
      timers.push(setTimeout(() => cb.current.onDone?.(), 1150));
    };

    const tick = (t) => {
      const p = Math.min(1, (t - t0) / DURATION);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      setLines(Math.min(LOG.length, Math.floor(p * (LOG.length + 0.6))));
      if (p < 1) raf = requestAnimationFrame(tick);
      else timers.push(setTimeout(finish, 260));
    };
    raf = requestAnimationFrame(tick);

    // Any key / click skips the intro.
    const skip = () => finish();
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
      document.documentElement.classList.remove("no-scroll");
    };
  }, []);

  return (
    <div className={`intro ${leaving ? "is-leaving" : ""}`} aria-hidden="true">
      <div className="intro__panel intro__panel--accent" />
      <div className="intro__panel">
        <div className="intro__top">
          <pre className="intro__banner">{`  :: ${PROFILE.firstName.toLowerCase()}.dev ::        (${PROFILE.location}, IN)`}</pre>
          <ol className="intro__log">
            {LOG.slice(0, lines).map(([lvl, msg], i) => (
              <li key={i}>
                <span className="intro__lvl">{lvl}</span>
                <span className="intro__thread">[main]</span>
                {msg}
              </li>
            ))}
          </ol>
        </div>
        <div className="intro__bottom">
          <span className="intro__hint">Press any key to skip</span>
          <span className="intro__count">
            {String(count).padStart(3, "0")}
            <small>%</small>
          </span>
        </div>
        <span className="intro__bar" style={{ transform: `scaleX(${count / 100})` }} />
      </div>
    </div>
  );
}
