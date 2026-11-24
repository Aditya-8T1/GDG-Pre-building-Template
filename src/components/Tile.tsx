import type { Shape, Tone } from "@/data/verticals";

// The Tile is the building block of the whole design.
//   shape -> the vertical (circle = AI / ML, dome = Cloud, ...)
//   tone  -> the event type (blue = workshop, red = hackathon, ...)
// A "neutral" tile is grey and means "nothing scheduled here right now".

const fill: Record<Tone, string> = {
  blue: "var(--g-blue)",
  red: "var(--g-red)",
  yellow: "var(--g-yellow)",
  green: "var(--g-green)",
  neutral: "var(--tile)",
};

// Each shape is drawn inside a 58 x 58 box using the current text colour.
export function ShapeMark({ shape }: { shape: Shape }) {
  switch (shape) {
    case "square":
      return <rect x="17" y="17" width="24" height="24" rx="4" fill="currentColor" />;
    case "circle":
      return <circle cx="29" cy="29" r="14" fill="currentColor" />;
    case "dome":
      return <path d="M10 38a19 19 0 0 1 38 0z" fill="currentColor" />;
    case "ring":
      return <circle cx="29" cy="29" r="13" fill="none" stroke="currentColor" strokeWidth="6" />;
    case "triangle":
      return <path d="M13 43l16-29 16 29z" fill="currentColor" />;
    case "quarter":
      return <path d="M12 46V12h34A34 34 0 0 1 12 46z" fill="currentColor" />;
    case "dots":
      return (
        <g fill="currentColor">
          {[17, 29, 41].map((y) => [17, 29, 41].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" />))}
        </g>
      );
    case "stripes":
      return <path d="M14 17h30M14 29h30M14 41h30" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />;
  }
}

type TileProps = {
  shape?: Shape; // leave out for a plain colour block
  tone?: Tone;
  size?: number; // width and height in px
  label?: string; // if given, screen readers announce it; otherwise the tile is decorative
  className?: string;
};

export function Tile({ shape, tone = "neutral", size = 40, label, className = "" }: TileProps) {
  // On a coloured tile the shape is "cut out" in the page colour.
  // On a neutral tile the shape is drawn in grey.
  const markColour = tone === "neutral" ? "var(--shape)" : "var(--bg)";

  return (
    <svg
      viewBox="0 0 58 58"
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
      style={{ color: markColour }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <rect width="58" height="58" rx="12" fill={fill[tone]} />
      {shape ? <ShapeMark shape={shape} /> : null}
    </svg>
  );
}
