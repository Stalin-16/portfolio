/**
 * Splits text into masked words that rise in when an ancestor gains `is-in`.
 * Wrap a word in *asterisks* to set it in the italic serif accent.
 * Screen readers get the plain sentence once.
 */
export default function SplitText({ text, offset = 0, className = "" }) {
  const words = text.split(" ");
  return (
    <span className={`split ${className}`}>
      <span className="sr-only">{text.replaceAll("*", "")}</span>
      <span aria-hidden="true">
        {words.map((word, i) => {
          const em = word.startsWith("*") && word.endsWith("*");
          const clean = em ? word.slice(1, -1) : word;
          return (
            <span key={i}>
              <span className="split__w">
                <span className="split__i" style={{ "--i": i + offset }}>
                  {em ? <em>{clean}</em> : clean}
                </span>
              </span>
              {i < words.length - 1 ? " " : null}
            </span>
          );
        })}
      </span>
    </span>
  );
}
