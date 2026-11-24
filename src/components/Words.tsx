import { Fragment } from "react";

// Splits a line of text into words that rise into view one after another.
// Each word sits inside a mask (overflow hidden), so it appears to come up from
// behind an edge. Pure CSS: see ".word" in globals.css.
// "start" is the position of the first word in the overall sequence.
// "dot" swaps the full stop after the last word for a small tile in that colour.
type Props = { text: string; start?: number; dot?: "blue" | "red" | "yellow" | "green" };

const dotColour = { blue: "bg-g-blue", red: "bg-g-red", yellow: "bg-g-yellow", green: "bg-g-green" };

export function Words({ text, start = 0, dot }: Props) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="word-mask">
            <span className="word" style={{ "--i": start + i } as React.CSSProperties}>
              {word}
              {dot && i === words.length - 1 ? (
                <>
                  <span className="sr-only">.</span>
                  <span
                    aria-hidden
                    className={`type-dot ${dotColour[dot]}`}
                    style={{ "--i": start + i } as React.CSSProperties}
                  />
                </>
              ) : null}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}
