import { useReveal } from "../../hooks/useReveal";

/** Fades/lifts its content in once it scrolls into view. */
export default function Reveal({
  as = "div",
  className = "",
  delay = 0,
  style,
  children,
  ...rest
}) {
  const ref = useReveal();
  const Tag = as;
  return (
    <Tag
      ref={ref}
      className={`rv ${className}`}
      style={{ "--d": `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
