// The tile system:
//   SHAPE  = which vertical something belongs to
//   COLOUR = what type of event it is
// Every tile on the site is built from these two lists.

export type Shape =
  | "square"
  | "circle"
  | "dome"
  | "ring"
  | "triangle"
  | "quarter"
  | "dots"
  | "stripes";

export type VerticalId =
  | "dev"
  | "aiml"
  | "cloud"
  | "research"
  | "cp"
  | "security"
  | "oss"
  | "events";

export type Vertical = {
  id: VerticalId;
  name: string;
  short: string; // used on filter buttons, where space is tight
  shape: Shape;
  blurb: string;
};

export const verticals: Vertical[] = [
  { id: "dev", name: "Development", short: "Dev", shape: "square", blurb: "Web, Android and everything that ships." },
  { id: "aiml", name: "AI / ML", short: "AI / ML", shape: "circle", blurb: "Models, data and the Gemini API." },
  { id: "cloud", name: "Cloud", short: "Cloud", shape: "dome", blurb: "Firebase, Google Cloud and deployment." },
  { id: "research", name: "Research", short: "Research", shape: "ring", blurb: "Reading papers and writing our own." },
  { id: "cp", name: "Competitive Programming", short: "CP", shape: "triangle", blurb: "Contests, ladders and problem solving." },
  { id: "security", name: "Cybersecurity", short: "Security", shape: "quarter", blurb: "CTFs and how things break." },
  { id: "oss", name: "Open Source", short: "Open Source", shape: "dots", blurb: "First pull requests and beyond." },
  { id: "events", name: "Events", short: "Events", shape: "stripes", blurb: "The people who make it all happen." },
];

export type EventTypeId = "workshop" | "hackathon" | "talk" | "community";
export type Tone = "blue" | "red" | "yellow" | "green" | "neutral";

export type EventType = {
  id: EventTypeId;
  name: string;
  plural: string;
  blurb: string;
  tone: Exclude<Tone, "neutral">;
};

export const eventTypes: EventType[] = [
  { id: "workshop", name: "Workshop", plural: "Workshops", tone: "blue", blurb: "Hands-on sessions where everyone builds the same thing, step by step." },
  { id: "hackathon", name: "Hackathon", plural: "Hackathons", tone: "red", blurb: "Long builds with a team, a deadline and mentors on the floor." },
  { id: "talk", name: "Talk", plural: "Talks", tone: "yellow", blurb: "One topic, explained by someone who has actually done it." },
  { id: "community", name: "Community", plural: "Community", tone: "green", blurb: "Study jams, open nights and meetups. Come as you are." },
];

export function getVertical(id: VerticalId): Vertical {
  return verticals.find((v) => v.id === id)!;
}

export function getEventType(id: EventTypeId): EventType {
  return eventTypes.find((t) => t.id === id)!;
}

// Tailwind classes for coloured text and soft backgrounds, per tone.
export const toneText: Record<Tone, string> = {
  blue: "text-blue-t",
  red: "text-red-t",
  yellow: "text-yellow-t",
  green: "text-green-t",
  neutral: "text-muted",
};

export const toneSoft: Record<Tone, string> = {
  blue: "bg-blue-soft",
  red: "bg-red-soft",
  yellow: "bg-yellow-soft",
  green: "bg-green-soft",
  neutral: "bg-tile",
};

export const toneBorder: Record<Tone, string> = {
  blue: "border-g-blue",
  red: "border-g-red",
  yellow: "border-g-yellow",
  green: "border-g-green",
  neutral: "border-line",
};
