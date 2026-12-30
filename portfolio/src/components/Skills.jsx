import { useState } from "react";
import { CORE_STACK, SKILLS } from "../data/content";
import { pad } from "../lib/motion";
import SectionHead from "./ui/SectionHead";
import Reveal from "./ui/Reveal";
import "../styles/skills.css";

// "Apache Kafka" should light up "Kafka" too; "Java" must not match "JavaScript".
const matches = (item, core) => {
  if (!core) return false;
  if (item === core) return true;
  const token = core.split(" ").pop();
  return core.includes(" ") && item.split(/[\s/]/).includes(token);
};

export default function Skills() {
  const [focus, setFocus] = useState(null);
  const [openCat, setOpenCat] = useState(null);

  return (
    <section id="skills" className="skills section" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionHead
          id="skills-title"
          index="02"
          label="Skills & Technologies"
          title="Tools of the *trade*"
          aside="Technologies I work with to build scalable backend systems — indexed by discipline."
          align="right"
        />

        <div className="skills__grid">
          <aside className="skills__core" aria-label="Core stack">
            <p className="mono skills__core-label">Core stack — hover to trace</p>
            <ul>
              {CORE_STACK.map((c, i) => (
                <Reveal
                  as="li"
                  key={c.value}
                  delay={i * 90}
                  className={`core ${focus === c.value ? "is-focus" : ""}`}
                  onPointerEnter={() => setFocus(c.value)}
                  onPointerLeave={() => setFocus(null)}
                >
                  <button
                    type="button"
                    className="core__btn"
                    aria-pressed={focus === c.value}
                    onFocus={() => setFocus(c.value)}
                    onBlur={() => setFocus(null)}
                  >
                    <span className="core__label mono">{c.label}</span>
                    <span className="core__value">{c.value}</span>
                  </button>
                </Reveal>
              ))}
            </ul>
          </aside>

          <ol className="skills__index">
            {Object.entries(SKILLS).map(([cat, items], i) => {
              const hasMatch = items.some((s) => matches(s, focus));
              return (
                <Reveal
                  as="li"
                  key={cat}
                  delay={(i % 5) * 50}
                  className={`sk ${hasMatch ? "is-match" : ""} ${focus && !hasMatch ? "is-dim" : ""} ${openCat === cat ? "is-open" : ""}`}
                  onPointerEnter={() => setOpenCat(cat)}
                  onPointerLeave={() => setOpenCat(null)}
                >
                  <span className="sk__idx mono">{pad(i + 1)}</span>
                  <h3 className="sk__cat">{cat}</h3>
                  <ul className="sk__items">
                    {items.map((s) => (
                      <li key={s} className={matches(s, focus) ? "is-hit" : ""}>
                        {s}
                      </li>
                    ))}
                  </ul>
                  <span className="sk__count mono" aria-label={`${items.length} technologies`}>
                    ×{items.length}
                  </span>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
