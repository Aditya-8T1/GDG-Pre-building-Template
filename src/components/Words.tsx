import { Fragment } from "react";

// Splits a line of text into words that rise into view one after another.
// Each word sits inside a mask (overflow hidden), so it appears to come up from
// behind an edge. Pure CSS: see ".word" in globals.css.
// "start" is the position of the first word in the overall sequence.
export function Words({ text, start = 0, className = "" }: { text: string; start?: number; className?: string }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <span className="word-mask">
            <span className={`word ${className}`.trim()} style={{ "--i": start + i } as React.CSSProperties}>
              {word}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}
