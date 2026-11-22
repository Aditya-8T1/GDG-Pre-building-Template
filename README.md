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
| `/events` | All events with search, filters by event type and vertical, and a switch between Upcoming and Memories (past events with photos). The filters live in the page address, so the back button restores them and a filtered view can be shared as a link |
| `/events/[slug]` | One event: date, time, venue or online details, registration link, agenda, speakers, recap |
| `/team` | Team profiles grouped by role, with a filter by vertical |

## Built with

- [Next.js](https://nextjs.org) (App Router) and [React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- TypeScript
- [Motion](https://motion.dev) for the animations that depend on state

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

## Motion

Every animation moves or fades an element and nothing else, so the browser can run it without re-doing page layout. That keeps scrolling at a steady 60 frames per second, including with the processor slowed four times in testing.

| Where | What happens | Built with |
| --- | --- | --- |
| Every page | Headings and hero content rise in on load. On Home the headline arrives word by word and the accent word takes its colour last | CSS |
| Below the fold | Sections arrive as you scroll and rewind when you scroll back | CSS scroll-driven animations |
| Navbar | Slides away on scroll down, returns on scroll up | CSS and a small scroll listener |
| Hero mosaic | A puzzle: it opens scrambled and solves itself, then a row or column slides one step every few seconds and single tiles turn in 90 degree clicks. | Motion |
| Countdown | Numbers flip like departure board cards | Motion |
| Events | Rows slide into place when you filter; the Upcoming and Memories views crossfade | Motion |
| Opening an event | The event's tile travels from the list into the page header | View Transitions |
| Event type panels | The corner tile turns as the panel scrolls past | CSS scroll-driven animations |
| Footer | The eight vertical tiles arrive in a wave | CSS scroll-driven animations |
| Section headings | A small tile rolls in and the words follow | CSS scroll-driven animations |
| Top edge | A four-colour bar fills as you scroll the page | CSS scroll-driven animations |
| Changing page | The old page lifts away and the new one rises in, while the navbar stays still | View Transitions |
| Team | Cards reshuffle when you filter. Portraits flip to show the person's vertical tile, on hover or tap | Motion and CSS |

- **Reduced motion.** If the device asks for less motion, movement is switched off and only gentle fades remain.
- **Phones.** Phones get the same set, minus hover effects. Portraits flip on tap.
- **Idle work stops when unseen.** The mosaic stops swapping when it is off screen or the tab is hidden.
- **Nothing depends on JavaScript to be visible.** Content is in the HTML first, and animation is added on top.

## Credits

- Font: [Figtree](https://fonts.google.com/specimen/Figtree) by Erik Kennedy, SIL Open Font License, loaded through [Fontsource](https://fontsource.org)
- Icons: [Lucide](https://lucide.dev), ISC License
- Animation: [Motion](https://motion.dev), MIT License
- All tile shapes and patterns are original and drawn in code. The site uses no photos or third-party artwork.

This is a student project for a community design challenge. It is not an official Google website.
