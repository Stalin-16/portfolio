import { useEffect, useRef, useState } from "react";
import { NAV_LINKS, PROFILE } from "../data/content";
import { subscribeScroll } from "../lib/scroll";
import { isAutoScrolling } from "../lib/smoothScroll";
import { pad } from "../lib/motion";
import { GitHubIcon, LinkedInIcon } from "./ui/Icons";
import "../styles/nav.css";

export default function Nav({ active, onNavigate, theme, onToggleTheme, copied, onCopy }) {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const barRef = useRef(null);
  const linksRef = useRef(null);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const returnFocus = useRef(true);

  // Scroll progress bar + hide-on-scroll-down / show-on-scroll-up.
  useEffect(() => {
    let last = window.scrollY;
    return subscribeScroll(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      const nav = navRef.current;
      if (!nav) return;
      nav.classList.toggle("is-scrolled", y > 24);
      // Section jumps manage visibility themselves (see below).
      if (isAutoScrolling()) {
        last = y;
        return;
      }
      if (Math.abs(y - last) > 8) {
        nav.classList.toggle("is-hidden", y > last && y > window.innerHeight * 0.6);
        last = y;
      }
    });
  }, []);

  // During a nav-initiated jump, tuck the bar away so it never covers the
  // sliver of the previous section left visible above the target.
  useEffect(() => {
    const onStart = () => navRef.current?.classList.toggle("is-hidden", true);
    const onEnd = () =>
      navRef.current?.classList.toggle("is-hidden", window.scrollY > window.innerHeight * 0.6);
    window.addEventListener("autoscroll:start", onStart);
    window.addEventListener("autoscroll:end", onEnd);
    return () => {
      window.removeEventListener("autoscroll:start", onStart);
      window.removeEventListener("autoscroll:end", onEnd);
    };
  }, []);

  // Sliding indicator under the active link (DOM-measured, no re-render).
  useEffect(() => {
    const wrap = linksRef.current;
    if (!wrap) return;
    const place = () => {
      const el = wrap.querySelector(`[data-id="${active}"]`);
      wrap.style.setProperty("--ind-o", el ? 1 : 0);
      if (!el) return;
      wrap.style.setProperty("--ind-x", `${el.offsetLeft}px`);
      wrap.style.setProperty("--ind-w", `${el.offsetWidth}px`);
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  // Mobile menu: lock scroll, focus first link, close on Escape.
  useEffect(() => {
    if (!open) return;
    const toggleBtn = toggleRef.current;
    document.documentElement.classList.add("no-scroll");
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const first = menuRef.current?.querySelector("a");
    const t = setTimeout(() => first?.focus(), 150);
    return () => {
      clearTimeout(t);
      document.documentElement.classList.remove("no-scroll");
      window.removeEventListener("keydown", onKey);
      // Return focus to the menu button only on a plain close — after a
      // link click, focus belongs to the section we navigated to.
      if (returnFocus.current) toggleBtn?.focus();
      returnFocus.current = true;
    };
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    if (open) returnFocus.current = false;
    setOpen(false);
    onNavigate(id, { fromMenu: open });
  };

  return (
    <>
      <header ref={navRef} className={`nav ${open ? "is-open" : ""}`}>
        <div className="nav__inner">
          <a href="#top" className="nav__logo" onClick={(e) => go(e, "top")} aria-label={`${PROFILE.firstName} ${PROFILE.lastName} — back to top`}>
            <span className="nav__mark">S</span>
            <span className="nav__full"><span>talin</span></span>
            <span className="nav__mark">B</span>
            <span className="nav__full"><span>huvanendran</span></span>
            <span className="nav__dot" aria-hidden="true" />
          </a>

          <nav aria-label="Primary" className="nav__primary">
            <ul ref={linksRef} className="nav__links">
              {NAV_LINKS.map((label, i) => {
                const id = label.toLowerCase();
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      data-id={id}
                      className={`nav__link ${active === id ? "is-active" : ""}`}
                      aria-current={active === id ? "true" : undefined}
                      onClick={(e) => go(e, id)}
                    >
                      <span className="nav__num">{pad(i + 1)}</span>
                      <span className="nav__label" data-text={label}>
                        <span>{label}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
              <li className="nav__ind" aria-hidden="true" />
            </ul>
          </nav>

          <div className="nav__actions">
            <button
              type="button"
              className="nav__theme"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
              </svg>
            </button>
            <button type="button" className="nav__hire" onClick={onCopy}>
              <span className="nav__hire-dot" aria-hidden="true" />
              {copied ? "Email copied" : "Hire me"}
            </button>
            <button
              ref={toggleRef}
              type="button"
              className="nav__burger"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span className="nav__burger-lines" aria-hidden="true" />
            </button>
          </div>
        </div>
        <span ref={barRef} className="nav__progress" aria-hidden="true" />
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`menu ${open ? "is-open" : ""}`}
        inert={!open}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile">
          <ol className="menu__links">
            {NAV_LINKS.map((label, i) => {
              const id = label.toLowerCase();
              return (
                <li key={id} style={{ "--i": i }}>
                  <a href={`#${id}`} onClick={(e) => go(e, id)}>
                    <span className="menu__num mono">{pad(i + 1)}</span>
                    <span className="menu__label">{label}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
        <div className="menu__foot">
          <button type="button" className="mono" onClick={onCopy}>
            {copied ? "Copied ✓" : PROFILE.email}
          </button>
          <div className="menu__social">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon width={20} height={20} />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon width={20} height={20} />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
