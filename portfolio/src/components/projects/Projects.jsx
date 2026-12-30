import { useRef, useState } from "react";
import { PROJECTS } from "../../data/content";
import { useReveal } from "../../hooks/useReveal";
import { pad } from "../../lib/motion";
import SectionHead from "../ui/SectionHead";
import SplitText from "../ui/SplitText";
import { ArrowIcon } from "../ui/Icons";
import ProjectDiagram from "./ProjectDiagram";
import "../../styles/projects.css";

export default function Projects() {
  const [state, setState] = useState({ index: 0, dir: 1 });
  const showcaseRef = useReveal();
  const tabRefs = useRef([]);
  const { index, dir } = state;
  const project = PROJECTS[index];
  const total = PROJECTS.length;

  const select = (next, focusTab = false) => {
    const i = (next + total) % total;
    if (i === index) return;
    setState({ index: i, dir: i > index ? 1 : -1 });
    if (focusTab) tabRefs.current[i]?.focus();
  };

  const onTabKey = (e) => {
    if (e.key === "ArrowRight") select(index + 1, true);
    else if (e.key === "ArrowLeft") select(index - 1, true);
    else if (e.key === "Home") select(0, true);
    else if (e.key === "End") select(total - 1, true);
    else return;
    e.preventDefault();
  };

  return (
    <section id="projects" className="projects section stage" aria-labelledby="projects-title">
      <div className="wrap">
        <SectionHead
          id="projects-title"
          index="04"
          label="Key projects"
          title="Selected *case* studies"
          aside="Production systems I've architected and shipped."
        />

        <div ref={showcaseRef} className="pj">
          <div className="pj__tabs" role="tablist" aria-label="Projects" onKeyDown={onTabKey}>
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`pj-tab-${p.id}`}
                role="tab"
                type="button"
                aria-selected={i === index}
                aria-controls="pj-panel"
                tabIndex={i === index ? 0 : -1}
                className={`pj__tab ${i === index ? "is-active" : ""}`}
                onClick={() => select(i)}
              >
                <span className="pj__tab-num mono">{pad(i + 1)}</span>
                <span className="pj__tab-title">{p.short}</span>
                <span className="pj__tab-tag mono">{p.tag}</span>
                <span className="pj__tab-bar" aria-hidden="true" />
              </button>
            ))}
          </div>

          <article
            key={project.id}
            id="pj-panel"
            role="tabpanel"
            aria-labelledby={`pj-tab-${project.id}`}
            className="pj__panel"
            data-dir={dir}
          >
            <figure className="pj__visual">
              <div className="pj__visual-inner">
                <span className="pj__big-num" aria-hidden="true">
                  {pad(index + 1)}
                </span>
                <ProjectDiagram id={project.id} />
              </div>
              <figcaption className="mono">
                <span>Fig. {pad(index + 1)} — illustrative architecture</span>
                <span>{project.company}</span>
              </figcaption>
            </figure>

            <div className="pj__content">
              <p className="pj__meta mono pj__in" style={{ "--k": 0 }}>
                <span className="pj__tag">{project.tag}</span>
                <span>Built at {project.company}</span>
              </p>
              <h3 className="pj__title">
                <SplitText text={project.title} />
              </h3>
              <p className="pj__desc pj__in" style={{ "--k": 2 }}>
                {project.description}
              </p>

              <div className="pj__block pj__in" style={{ "--k": 3 }}>
                <h4 className="mono">Highlights</h4>
                <ol className="pj__highlights">
                  {project.highlights.map((h, i) => (
                    <li key={h}>
                      <span className="mono">{pad(i + 1)}</span>
                      {h}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="pj__block pj__in" style={{ "--k": 4 }}>
                <h4 className="mono">Stack</h4>
                <ul className="pj__stack">
                  {project.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          <div className="pj__controls">
            <button type="button" className="pj__arrow" onClick={() => select(index - 1)} aria-label="Previous project">
              <ArrowIcon dir="left" width={20} height={20} />
            </button>
            <p className="pj__counter mono" aria-live="polite">
              <span className="pj__counter-cur">{pad(index + 1)}</span>
              <span className="pj__counter-track" aria-hidden="true">
                <span style={{ transform: `scaleX(${(index + 1) / total})` }} />
              </span>
              <span>{pad(total)}</span>
              <span className="sr-only">: {project.title}</span>
            </p>
            <button type="button" className="pj__arrow" onClick={() => select(index + 1)} aria-label="Next project">
              <ArrowIcon width={20} height={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
