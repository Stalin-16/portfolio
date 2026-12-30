import { useRef } from "react";
import { EDUCATION, EXPERIENCES, PROFILE } from "../data/content";
import { useScrollProgress } from "../hooks/useScrollProgress";
import SectionHead from "./ui/SectionHead";
import Reveal from "./ui/Reveal";
import "../styles/about.css";

// The statement is the original summary; *starred* words get the accent.
const STATEMENT =
  "I'm a software engineer building production-grade backend systems for *FinTech* and *enterprise SaaS* — 3+ years delivering scalable microservices, Kafka-driven event pipelines, and secure multi-tenant APIs from Chennai.";

// Track *emphasis* across multi-word spans like "*enterprise SaaS*".
let inEm = false;
const WORDS = STATEMENT.split(" ").map((raw) => {
  const opens = raw.startsWith("*");
  const closes = raw.replace(/[.,]$/, "").endsWith("*");
  const em = inEm || opens;
  inEm = (inEm || opens) && !closes;
  return { text: raw.replaceAll("*", ""), em };
});


const current = EXPERIENCES.find((e) => e.type === "current");

const LEDGER = [
  ["Role", PROFILE.role],
  ["Focus", PROFILE.focus],
  ["Currently", `${current.role} — ${current.company}`],
  ["Based in", PROFILE.workLocations],
  ["Education", `${EDUCATION.degree}, ${EDUCATION.period}`],
  ["Seeking", "Backend roles at product & FinTech companies"],
];

export default function About() {
  const textRef = useRef(null);
  useScrollProgress(textRef, { start: 0.9, end: 0.55 });

  return (
    <section id="about" className="about section" aria-labelledby="about-title">
      <div className="wrap about__grid">
        <div className="about__side">
          <SectionHead id="about-title" index="01" label="About" title="The short *version*" />
        </div>

        <div className="about__main">
          <p ref={textRef} className="about__statement" style={{ "--n": WORDS.length }}>
            <span className="sr-only">{STATEMENT.replaceAll("*", "")}</span>
            <span aria-hidden="true">
              {WORDS.map((w, i) => (
                <span key={i} className={`about__w ${w.em ? "is-em" : ""}`} style={{ "--i": i }}>
                  {w.text}{" "}
                </span>
              ))}
            </span>
          </p>

          <dl className="about__ledger">
            {LEDGER.map(([k, v], i) => (
              <Reveal key={k} className="about__row" delay={i * 60}>
                <dt className="mono">
                  <span>{String(i + 1).padStart(2, "0")}</span> {k}
                </dt>
                <dd>{v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
