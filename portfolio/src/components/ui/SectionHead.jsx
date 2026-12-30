import { useReveal } from "../../hooks/useReveal";
import SplitText from "./SplitText";

export default function SectionHead({ index, label, title, aside, align = "left", id }) {
  const ref = useReveal();
  return (
    <header ref={ref} className={`shead ${align === "right" ? "shead--right" : ""}`}>
      <div className="shead__meta mono">
        <span className="shead__idx">{index}</span>
        <span className="shead__rule" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <h2 className="shead__title" id={id}>
        <SplitText text={title} />
      </h2>
      {aside ? <p className="shead__aside">{aside}</p> : null}
    </header>
  );
}
