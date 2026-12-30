import { useEffect, useRef } from "react";
import { HERO_STATS, PROFILE } from "../../data/content";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { useClock } from "../../hooks/useClock";
import { finePointer, reducedMotion } from "../../lib/motion";
import Magnetic from "../ui/Magnetic";
import { ArrowIcon } from "../ui/Icons";
import Rotator from "./Rotator";
import StreamBand from "./StreamBand";
import "../../styles/hero.css";

const YEAR = new Date().getFullYear();
const BADGE = "SOFTWARE ENGINEER ✶ JAVA ✶ SPRING BOOT ✶ KAFKA ✶ ";

export default function Hero({ ready, onNavigate }) {
  const heroRef = useRef(null);
  const nameRef = useRef(null);
  const time = useClock();
  useScrollProgress(heroRef, { start: 0, end: 0 });

  // Variable-font proximity: letters near the pointer get lighter and warmer.
  useEffect(() => {
    const hero = heroRef.current;
    const name = nameRef.current;
    if (!hero || !name || !finePointer() || reducedMotion()) return;
    const letters = [...name.querySelectorAll(".hero__ch")];
    let raf = 0;
    let px = -1e4;
    let py = -1e4;
    const update = () => {
      raf = 0;
      for (const l of letters) {
        const r = l.getBoundingClientRect();
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
        const t = Math.max(0, 1 - d / 420);
        l.style.setProperty("--t", (t * t).toFixed(3));
      }
    };
    const move = (e) => {
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(update);
    };
    const leave = () => {
      px = py = -1e4;
      if (!raf) raf = requestAnimationFrame(update);
    };
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);

  const go = (e, id) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="hero"
      data-ready={ready}
      aria-labelledby="hero-title"
    >
      <div className="hero__wrap wrap">
        <div className="hero__meta mono">
          <span className="hero__fade" style={{ "--d": "0.1s" }}>
            Portfolio — Vol. {YEAR}
          </span>
          <span className="hero__fade hero__meta-loc" style={{ "--d": "0.2s" }}>
            {PROFILE.location}, IN {time && <>· {time} IST</>}
          </span>
          <span className="hero__fade hero__status" style={{ "--d": "0.3s" }}>
            <i aria-hidden="true" /> Available for opportunities
          </span>
        </div>

        <div className="hero__stage">
          <h1 id="hero-title" ref={nameRef} className="hero__name">
            <span className="sr-only">
              {PROFILE.firstName} {PROFILE.lastName}, {PROFILE.role}
            </span>
            <span className="hero__first" aria-hidden="true">
              {[...PROFILE.firstName.toUpperCase()].map((ch, i) => (
                <span className="hero__mask" key={i}>
                  <span className="hero__ch" style={{ "--i": i }}>
                    {ch}
                  </span>
                </span>
              ))}
            </span>
            <span className="hero__last" aria-hidden="true">
              <span className="hero__last-inner">
                {PROFILE.lastName}
                <span className="hero__period">.</span>
              </span>
            </span>
          </h1>

          <div className="hero__portrait">
            <figure className="hero__frame" data-cursor="Hello 👋">
              <div className="hero__img">
                <img
                  src="/portrait-720.jpg"
                  srcSet="/portrait-720.jpg 720w, /portrait-1080.jpg 1080w"
                  sizes="(max-width: 760px) 60vw, 26vw"
                  width="720"
                  height="1080"
                  alt={`Illustrated portrait of ${PROFILE.firstName} at a desk, holding coffee and a laptop`}
                  fetchPriority="high"
                />
              </div>
              <figcaption className="mono">
                <span>Fig. 00</span>
                <span>The engineer, illustrated</span>
              </figcaption>
            </figure>
            <a href="#about" className="hero__badge" onClick={(e) => go(e, "about")} aria-label="Scroll to About">
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <defs>
                  <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                </defs>
                <text>
                  <textPath href="#badge-circle" textLength="286" lengthAdjust="spacing">{BADGE}</textPath>
                </text>
              </svg>
              <span className="hero__badge-arrow"><ArrowIcon dir="down" width={22} height={22} /></span>
            </a>
          </div>

          <div className="hero__intro">
            <p className="hero__role hero__fade" style={{ "--d": "0.75s" }}>
              <span className="hero__role-rule" aria-hidden="true" />
              {PROFILE.role}
              <span className="hero__role-focus">{PROFILE.focus}</span>
            </p>
            <p className="hero__lede hero__fade" style={{ "--d": "0.85s" }}>
              Building production-grade backend systems for <em>FinTech</em> and{" "}
              <em>enterprise SaaS</em> — specialising in{" "}
              <Rotator words={PROFILE.expertise} play={ready} />
            </p>
            <div className="hero__ctas hero__fade" style={{ "--d": "0.95s" }}>
              <Magnetic>
                <a href="#projects" className="btn btn--solid" onClick={(e) => go(e, "projects")}>
                  View projects <span className="btn__arrow"><ArrowIcon dir="down" /></span>
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#contact" className="btn" onClick={(e) => go(e, "contact")}>
                  Contact me <span className="btn__arrow"><ArrowIcon /></span>
                </a>
              </Magnetic>
            </div>
          </div>

          <dl className="hero__stats">
            {HERO_STATS.map(([n, label], i) => (
              <div key={label} className="hero__stat hero__fade" style={{ "--d": `${1.05 + i * 0.08}s` }}>
                <dt className="mono">{label}</dt>
                <dd>{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="hero__fade hero__streamwrap" style={{ "--d": "1.2s" }}>
        <StreamBand />
      </div>
    </section>
  );
}
