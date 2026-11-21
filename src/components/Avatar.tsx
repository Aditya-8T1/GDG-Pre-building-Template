import type { Tone } from "@/data/verticals";

// A person's initials on a tile-shaped block.
// Used until real photos exist. The soft tints keep the dark text easy to read.
const tint: Record<Exclude<Tone, "neutral">, string> = {
  blue: "#8ab4f8",
  red: "#f28b82",
  yellow: "#fdd663",
  green: "#81c995",
};

export function initialsOf(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

type Props = {
  name: string;
  tone: Exclude<Tone, "neutral">;
  size?: number;
  className?: string;
};

export function Avatar({ name, tone, size = 44, className = "" }: Props) {
  return (
    <span
      role="img"
      aria-label={name}
      className={`inline-flex shrink-0 items-center justify-center font-extrabold text-[#1f1f1f] ${className}`}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        borderRadius: size * 0.22,
        backgroundColor: tint[tone],
      }}
    >
      {initialsOf(name)}
    </span>
  );
}
