import type { Metadata } from "next";
import { Avatar } from "@/components/Avatar";
import { EventPoster } from "@/components/EventPoster";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";
import { Tile } from "@/components/Tile";
import { eventTypes, verticals, type Tone } from "@/data/verticals";

// The design system on one page. Everything here is rendered with the same
// components and tokens as the real site, so it can never drift out of date.
// It is not in the navigation (the brief asks for three pages); it is linked
// from the README and the design note.
export const metadata: Metadata = {
  title: "Design system",
  description: "Colours, type, tiles and components used across the site.",
  robots: { index: false },
};

const brand = [
  { name: "Blue", token: "--g-blue", className: "bg-g-blue", use: "Workshops" },
  { name: "Red", token: "--g-red", className: "bg-g-red", use: "Hackathons" },
  { name: "Yellow", token: "--g-yellow", className: "bg-g-yellow", use: "Talks" },
  { name: "Green", token: "--g-green", className: "bg-g-green", use: "Community" },
];

const surfaces = [
  { name: "Page", token: "--bg", className: "bg-bg" },
  { name: "Card", token: "--card", className: "bg-card" },
  { name: "Tile", token: "--tile", className: "bg-tile" },
  { name: "Blue tint", token: "--blue-soft", className: "bg-blue-soft" },
  { name: "Red tint", token: "--red-soft", className: "bg-red-soft" },
  { name: "Yellow tint", token: "--yellow-soft", className: "bg-yellow-soft" },
  { name: "Green tint", token: "--green-soft", className: "bg-green-soft" },
];

const textColours = [
  { name: "Text", className: "text-fg" },
  { name: "Muted text", className: "text-muted" },
  { name: "Blue text", className: "text-blue-t" },
  { name: "Red text", className: "text-red-t" },
  { name: "Yellow text", className: "text-yellow-t" },
  { name: "Green text", className: "text-green-t" },
];

const tones: Exclude<Tone, "neutral">[] = ["blue", "red", "yellow", "green"];

const motionRules = [
  ["One idea", "Parts come together. Tiles slide, turn and land; nothing bounces around for its own sake."],
  ["Driven by the reader", "Scroll effects follow the scroll position, so scrolling back rewinds them."],
  ["Cheap to draw", "Only position, rotation, scale and opacity are animated, so pages stay smooth on phones."],
  ["Optional", "With reduced motion switched on in the device settings, everything is still and fully visible."],
];

// The colour and surface samples, shown once per theme.
function ThemeSample({ theme }: { theme: "light" | "dark" }) {
  return (
    <div data-theme={theme} className="rounded-card border border-line bg-bg p-5 text-fg sm:p-6">
      <p className="text-sm font-semibold text-muted">{theme === "light" ? "Light theme" : "Dark theme"}</p>

      <ul className="mt-4 grid grid-cols-4 gap-2">
        {brand.map((c) => (
          <li key={c.token}>
            <span className={`block h-14 rounded-tile ${c.className}`} />
            <span className="mt-1.5 block text-sm font-bold">{c.name}</span>
            <span className="block text-xs text-muted">{c.use}</span>
          </li>
        ))}
      </ul>

      <ul className="mt-5 grid grid-cols-4 gap-2">
        {surfaces.map((c) => (
          <li key={c.token}>
            <span className={`block h-10 rounded-tile border border-line ${c.className}`} />
            <span className="mt-1.5 block text-xs text-muted">{c.name}</span>
          </li>
        ))}
      </ul>

      <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3">
        {textColours.map((c) => (
          <li key={c.name} className={`font-semibold ${c.className}`}>
            {c.name}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <span className="btn btn-primary">Primary</span>
        <span className="btn btn-cta">Join</span>
        <span className="btn btn-outline">Outline</span>
        <span className="text-link">Text link</span>
        <span className="tag">Tag</span>
      </div>
    </div>
  );
}

export default function DesignSystemPage() {
  return (
    <PageTransition>
      <div className="container-page py-12 sm:py-16">
        <p className="text-sm font-semibold text-muted">GDG on Campus RVCE</p>
        <h1 className="h-display mt-2">Design system</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          One building block, the tile, carries the whole site. Its colour says what kind of event something
          is. Its shape says which vertical runs it. Everything below is drawn by the same code as the live
          pages.
        </p>

        {/* ---------- The tile ---------- */}
        <section aria-labelledby="ds-tile" className="mt-16">
          <SectionHeading id="ds-tile" tone="blue" shape="square">
            The tile
          </SectionHeading>
          <p className="mt-2 max-w-2xl text-muted">
            Four colours by eight shapes gives thirty-two tiles. A grey tile means nothing is scheduled.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="border-separate border-spacing-2 text-sm">
              <thead>
                <tr>
                  <td />
                  {verticals.map((v) => (
                    <th key={v.id} scope="col" className="px-1 pb-1 text-left font-semibold text-muted">
                      {v.short}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {eventTypes.map((type) => (
                  <tr key={type.id}>
                    <th scope="row" className="pr-3 text-left font-semibold">
                      {type.name}
                    </th>
                    {verticals.map((v) => (
                      <td key={v.id}>
                        <Tile tone={type.tone} shape={v.shape} size={56} label={`${type.name}, ${v.name}`} />
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="pr-3 text-left font-semibold text-muted">
                    Empty
                  </th>
                  {verticals.map((v) => (
                    <td key={v.id}>
                      <Tile shape={v.shape} size={56} label={`Nothing scheduled, ${v.name}`} />
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ---------- Colour ---------- */}
        <section aria-labelledby="ds-colour" className="mt-16">
          <SectionHeading id="ds-colour" tone="red" shape="circle">
            Colour
          </SectionHeading>
          <p className="mt-2 max-w-2xl text-muted">
            The four Google colours are used at full strength only on tiles and artwork. Text uses a darker
            (or, on dark, lighter) version of each so it stays readable, and every pair passes WCAG AA.
          </p>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <ThemeSample theme="light" />
            <ThemeSample theme="dark" />
          </div>
        </section>

        {/* ---------- Type ---------- */}
        <section aria-labelledby="ds-type" className="mt-16">
          <SectionHeading id="ds-type" tone="yellow" shape="dome">
            Type
          </SectionHeading>
          <p className="mt-2 max-w-2xl text-muted">
            Google Sans Flex, the open-source typeface from Google. Headings turn on its roundness setting, so
            the ends of the letters are rounded like the corners of a tile. Body text leaves it off.
          </p>
          <dl className="mt-6 space-y-6">
            <div>
              <dt className="text-sm text-muted">Display, 800, rounded</dt>
              <dd className="h-display">Many parts, one community</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Section, 800, rounded</dt>
              <dd className="h-section">Four ways to show up</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Card title, 800, rounded</dt>
              <dd className="h-card text-xl">Hack the Block</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Body, 400</dt>
              <dd className="max-w-xl text-lg">
                Teams of two to four get 24 hours to build something real, with mentors on the floor.
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Small, 400</dt>
              <dd className="text-sm text-muted">Sat, 12 Dec 2026, 10:00 AM, Main Auditorium</dd>
            </div>
          </dl>
        </section>

        {/* ---------- Artwork ---------- */}
        <section aria-labelledby="ds-art" className="mt-16">
          <SectionHeading id="ds-art" tone="green" shape="ring">
            Event artwork
          </SectionHeading>
          <p className="mt-2 max-w-2xl text-muted">
            Until there are photos, each event gets a cover generated from its own colour and shape. Five
            layouts keep neighbours different while staying in one family.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {tones.map((tone, i) => (
              <li key={tone}>
                <EventPoster
                  tone={tone}
                  shape={verticals[(i * 3 + 1) % 8].shape}
                  seed={i + 1}
                  label={`Sample cover in ${tone}`}
                  className="aspect-[4/3] w-full rounded-tile"
                />
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Shape and spacing ---------- */}
        <section aria-labelledby="ds-shape" className="mt-16">
          <SectionHeading id="ds-shape" tone="blue" shape="triangle">
            Corners, cards and people
          </SectionHeading>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="card p-5">
              <p className="h-card text-lg">Card</p>
              <p className="mt-1 text-sm text-muted">
                A thin line and a large corner. No shadows anywhere: depth comes from colour.
              </p>
            </div>
            <div className="rounded-card bg-yellow-soft p-5">
              <p className="h-card text-lg text-yellow-t">Tinted panel</p>
              <p className="mt-1 text-sm">A soft version of an event colour, used to group a whole section.</p>
            </div>
            <div className="card flex items-center gap-3 p-5">
              <Avatar name="Meera Iyer" tone="red" size={48} />
              <Avatar name="Rohan Kulkarni" tone="blue" size={48} />
              <p className="text-sm text-muted">People are shown as initials on a tile, so no photos are needed.</p>
            </div>
          </div>
        </section>

        {/* ---------- Motion ---------- */}
        <section aria-labelledby="ds-motion" className="mt-16">
          <SectionHeading id="ds-motion" tone="red" shape="quarter">
            Motion
          </SectionHeading>
          <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {motionRules.map(([title, body]) => (
              <div key={title}>
                <dt className="h-card text-lg">{title}</dt>
                <dd className="mt-1 text-muted">{body}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </PageTransition>
  );
}
