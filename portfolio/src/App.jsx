import { useCallback, useEffect, useState } from "react";
import { NAV_LINKS, PROFILE } from "./data/content";
import { useTheme } from "./hooks/useTheme";
import { useCopy } from "./hooks/useCopy";
import { reducedMotion } from "./lib/motion";
import { scrollToSection } from "./lib/smoothScroll";
import Intro from "./components/Intro";
import Nav from "./components/Nav";
import Hero from "./components/hero/Hero";
import Ticker from "./components/Ticker";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/projects/Projects";
import Contact from "./components/Contact";
import Cursor from "./components/ui/Cursor";

const SECTION_IDS = NAV_LINKS.map((l) => l.toLowerCase());

function shouldPlayIntro() {
  if (reducedMotion()) return false;
  try {
    return !sessionStorage.getItem("intro-seen");
  } catch {
    return false;
  }
}

export default function App() {
  const [intro, setIntro] = useState(() => (shouldPlayIntro() ? "playing" : "done"));
  const [active, setActive] = useState("");
  const [theme, toggleTheme] = useTheme();
  const [copied, copyEmail] = useCopy(PROFILE.email);

  // Highlight the nav link for whichever section crosses the middle of the viewport.
  useEffect(() => {
    const els = ["top", ...SECTION_IDS].map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === "top" ? "" : e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const navigate = useCallback((id, { fromMenu = false } = {}) => {
    const el = document.getElementById(id);
    if (!el) return;
    // Eased scroll that stops ~8% short, leaving the previous section peeking above.
    // From the mobile menu, start once its curtain has mostly lifted so the
    // trip is actually visible.
    scrollToSection(el, { delay: fromMenu ? 320 : 0 });
    // Move keyboard focus with the scroll, without a second jump.
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
    history.replaceState(null, "", id === "top" ? location.pathname + location.search : `#${id}`);
  }, []);

  const onIntroLeave = useCallback(() => setIntro("leaving"), []);
  const onIntroDone = useCallback(() => {
    try {
      sessionStorage.setItem("intro-seen", "1");
    } catch {
      /* ignore */
    }
    setIntro("done");
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {intro !== "done" && <Intro onLeave={onIntroLeave} onDone={onIntroDone} />}
      <Cursor />
      <Nav
        active={active}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={toggleTheme}
        copied={copied}
        onCopy={copyEmail}
      />
      <main id="main">
        <Hero ready={intro !== "playing"} onNavigate={navigate} />
        <Ticker />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact copied={copied} onCopy={copyEmail} onNavigate={navigate} />
      </main>
      <div className="grain" aria-hidden="true" />
      <div className={`toast ${copied ? "is-on" : ""}`} aria-hidden="true">
        <span className="toast__dot" />
        {PROFILE.email} copied to clipboard
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </p>
    </>
  );
}
