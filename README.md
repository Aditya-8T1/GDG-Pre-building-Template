# GDG on Campus RVCE: website design entry

An entry for **Interface Unlocked**, the GDG RVCE UI design challenge. It covers the three pages in the brief: Home, Events (with an event detail page) and Team.

**Live demo:** https://gdg-rvce.vercel.app

## The idea

**Many parts, one community.** The whole site is built from one kit of tiles.

- **Colour is the event type.** Blue for workshops, red for hackathons, yellow for talks, green for community meetups.
- **Shape is the vertical.** Each of the eight verticals has its own shape, such as a circle for AI / ML and a dome for Cloud.

So every event has its own tile. Firebase 101 is a blue dome: a Cloud workshop. The same tiles work as filters on the Events page, as avatars on the Team page, and as the hero mosaic on Home, where each coloured tile is a real upcoming event you can open.

## Screenshots

_Add screenshots here before submitting: Home, Events and Team, in light and dark, on desktop and phone._

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Intro, next event with a live countdown, latest recap, upcoming events, team and community links |
| `/events` | All events with search, filters by event type and vertical, and an upcoming or past switch |
| `/events/[slug]` | One event: date, time, venue or online details, registration link, agenda, speakers, recap |
| `/team` | Team profiles grouped by role, with a filter by vertical |

## Built with

- [Next.js](https://nextjs.org) (App Router) and [React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- TypeScript

There is no backend. All content is mock data in `src/data/`, and every page is pre-built as static HTML.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Other commands: `npm run build` makes the production build, and `npm run lint` checks the code.

## Project structure

```
src/
  app/          pages and the shared layout
  components/   reusable pieces (Tile, EventRow, Navbar, ...)
  data/         mock content: events, team, verticals, site links
  lib/          small helpers for dates and the clock
```

The design tokens (colours for both themes, fonts, corner sizes) are in `src/app/globals.css`.

## How it meets the brief

- **Light and dark themes.** A toggle in the navbar, remembered between visits. It follows the device setting on the first visit.
- **Responsive.** Laid out for phone, tablet and desktop.
- **Accessible.** Keyboard focus rings, a skip link, labelled controls, readable contrast in both themes, and colour is never the only cue: every coloured tile sits next to its name.
- **No tracking.** No analytics, counters, attendee lists, comments or chat.
- **Sample content only.** Every name, event and link is made up.
- **GDG brand.** Built around the four Google colours. The logo slot in the navbar is a plain placeholder until the official asset is shared.

## Credits

- Font: [Figtree](https://fonts.google.com/specimen/Figtree) by Erik Kennedy, SIL Open Font License, loaded through [Fontsource](https://fontsource.org)
- Icons: [Lucide](https://lucide.dev), ISC License
- All tile shapes and patterns are original and drawn in code. The site uses no photos or third-party artwork.

This is a student project for a community design challenge. It is not an official Google website.
