import { useEffect, useState } from "react";
import { reducedMotion } from "../../lib/motion";

/** Cycles through phrases with a vertical slot-machine roll. */
export default function Rotator({ words, interval = 2600, play = true }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!play || reducedMotion()) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval, play]);

  return (
    <span className="rotator">
      <span className="sr-only">{words.join(", ")}</span>
      <span className="rotator__track" aria-hidden="true">
        {words.map((w, i) => (
          <span
            key={w}
            className={`rotator__item ${i === index ? "is-current" : ""} ${
              i === (index - 1 + words.length) % words.length ? "is-prev" : ""
            }`}
          >
            {w}
          </span>
        ))}
      </span>
    </span>
  );
}
