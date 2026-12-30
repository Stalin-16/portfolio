import { useRef } from "react";
import { EDUCATION, EXPERIENCES } from "../data/content";
import { useScrollProgress } from "../hooks/useScrollProgress";
import { useReveal } from "../hooks/useReveal";
import { pad } from "../lib/motion";
import SectionHead from "./ui/SectionHead";
import "../styles/experience.css";

function Entry({ years, period, location, kicker, current, title, org, children }) {
  const ref = useReveal();
  return (
    <article ref={ref} className={`xp__item ${current ? "is-current" : ""}`}>
      <div className="xp__when">
        <p className="xp__years" aria-hidden="true">
          <span>{years[0]}</span>
          <span className="xp__dash">—</span>
          <span>{years[1]}</span>
        </p>
        <p className="mono xp__period">
          {period} · {location}
        </p>
      </div>
      <div className="xp__body">
        <span className="xp__node" aria-hidden="true" />
        <p className="mono xp__kicker">
          {kicker}
          {current && (
            <span className="xp__badge">
              <i aria-hidden="true" /> Current
            </span>
          )}
        </p>
        <h3 className="xp__role">{title}</h3>
        <p className="xp__org">{org}</p>
        {children}
      </div>
    </article>
  );
}

export default function Experience() {
  const railRef = useRef(null);
  useScrollProgress(railRef, { start: 0.65, end: 0.65 });

  return (
    <section id="experience" className="xp section" aria-labelledby="xp-title">
      <div className="wrap">
        <SectionHead id="xp-title" index="03" label="Experience" title="Work *log*" />

        <div ref={railRef} className="xp__list">
          <span className="xp__rail" aria-hidden="true">
            <span className="xp__fill" />
          </span>

          {EXPERIENCES.map((exp, i) => (
            <Entry
              key={exp.company}
              years={exp.years}
              period={exp.period}
              location={exp.location}
              kicker={`Entry ${pad(EXPERIENCES.length - i + 1)}`}
              current={exp.type === "current"}
              title={exp.role}
              org={exp.company}
            >
              <div className={`xp__detail ${exp.callout ? "has-callout" : ""}`}>
                <ol className="xp__points">
                  {exp.points.map((p, j) => (
                    <li key={j} style={{ "--j": j }}>
                      <span className="xp__pi mono">{pad(j + 1)}</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ol>
                {exp.callout && (
                  <aside className="xp__callout">
                    <strong>{exp.callout.value}</strong>
                    <span>{exp.callout.label}</span>
                  </aside>
                )}
              </div>
            </Entry>
          ))}

          <Entry
            years={EDUCATION.years}
            period={EDUCATION.period}
            location="Chennai"
            kicker="Entry 01 · Education"
            title={EDUCATION.degree}
            org={EDUCATION.school}
          >
            <p className="xp__edu mono">{EDUCATION.grade}</p>
          </Entry>
        </div>
      </div>
    </section>
  );
}
