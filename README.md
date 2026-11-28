# GDG on Campus RVCE: website design entry

An entry for **Interface Unlocked**, the GDG RVCE UI design challenge. It covers the three pages in the brief: Home, Events (with an event detail page) and Team.

**Live demo:** https://gdg-rvce.vercel.app

## The idea

**Many parts, one community.** The whole site is built from one kit of tiles.

- **Colour is the event type.** Blue for workshops, red for hackathons, yellow for talks, green for community meetups.
- **Shape is the vertical.** Each of the eight verticals has its own shape, such as a circle for AI / ML and a dome for Cloud.

So every event has its own tile. Firebase 101 is a blue dome: a Cloud workshop. The same tiles work as filters on the Events page, as badges on the Team page, as cover artwork for each event, and as the hero mosaic on Home, where each coloured tile is a real upcoming event you can open.

- **Design note (one page):** [docs/design-note.md](docs/design-note.md)
- **Design system, built from the live components:** https://gdg-rvce.vercel.app/design-system

## Screenshots

| Home, light | Home, dark |
| --- | --- |
| ![Home page in the light theme](docs/screenshots/home-light.png) | ![Home page in the dark theme](docs/screenshots/home-dark.png) |

| Events | Memories (past events), dark |
| --- | --- |
| ![Events list with search and filters](docs/screenshots/events.png) | ![Past events with their galleries](docs/screenshots/memories.png) |

| Event detail | Team |
| --- | --- |
| ![Detail page for one event](docs/screenshots/event.png) | ![Team page](docs/screenshots/team.png) |

| Design system | Phone |
| --- | --- |
| ![Design system page](docs/screenshots/design-system.png) | <img src="docs/screenshots/phone.png" alt="Home page on a phone" width="260"> |

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Intro, next event with a live countdown, latest recap, the eight verticals, the four event types, team and community links |
| `/events` | All events with search, filters by event type and vertical, and a switch between Upcoming and Memories (past events with photos). The filters live in the page address, so the back button restores them and a filtered view can be shared as a link. Press `/` to jump to the search box |
| `/events/[slug]` | One event: date, time, venue or online details, registration link, agenda, speakers, recap. "Add to calendar" downloads a calendar file for any calendar app, "Share" opens the share sheet or copies the link, and "Save as poster" prints the page as a clean poster or PDF |
| `/team` | Team profiles grouped by role, with a filter by vertical |
| `/design-system` | Not in the navigation. The colours, type, tiles and components on one page, for reviewers |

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

- **Light and dark themes.** A toggle in the navbar, remembered between visits. The site opens in light the first time.
- **Responsive.** Laid out for phone, tablet and desktop.
- **Accessible.** Keyboard focus rings, a skip link, labelled controls, readable contrast in both themes, and colour is never the only cue: every coloured tile sits next to its name.
- **No tracking.** No analytics, counters, attendee lists, comments or chat.
- **Sample content only.** Upcoming events, team members and links are made up. The five past events in Memories are real GDG RVCE events; their photos and numbers come from the chapter's own Instagram and LinkedIn posts, used with the lead's permission, and no student or speaker is named. Times and some agenda details for those events are approximate.
- **GDG brand.** Built around the four Google colours and set in Google Sans Flex. The navbar carries the official Google Developer Groups logo, exactly as published on gdg.community.dev (light and dark versions, swapped with the theme), and the footer says plainly that this is not an official Google website.

## Motion

Every animation moves or fades an element and nothing else, so the browser can run it without re-doing page layout. That keeps scrolling at a steady 60 frames per second, including with the processor slowed four times in testing.

| Where | What happens | Built with |
| --- | --- | --- |
| Every page | Headings and hero content rise in on load. On Home the headline arrives word by word and its two full stops, which are small tiles, pop in last | CSS |
| Home, verticals | The signature moment. Eight tiles start scattered and turned, then travel into line as you scroll. Scroll back and they drift apart again | Motion, tied to scroll position |
| Theme toggle | The new theme spreads out in a circle from the button | View Transitions |
| Below the fold | Sections arrive as you scroll and rewind when you scroll back | CSS scroll-driven animations |
| Navbar | Slides away on scroll down, returns on scroll up | CSS and a small scroll listener |
| Hero mosaic | A puzzle: it opens scrambled and solves itself. After that a row or column slides one step and slides back, and single tiles turn in 90 degree clicks, so it always comes to rest solved | CSS transitions and Motion |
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
- **Nothing depends on JavaScript to be visible.** Content is in the HTML first, in its final place, and animation is added on top.

## Measured

Lighthouse, run on the live site on 28 Nov 2026, with the real event photos and the official logo in place.

| | Accessibility | Best practices | SEO | Performance |
| --- | --- | --- | --- | --- |
| Desktop (Home) | 100 | 100 | 100 | 99 |
| Phone (simulated slow phone on slow 4G; Home, Events, one event page) | 100 | 100 | 100 | 82 to 92 |

A page weighs about 410 to 520 KB in total, photos, logo, font and scripts included. Layout shift is 0 on phone and under 0.02 on desktop. Phone performance scores move a few points between runs.

## Credits

- Font: [Google Sans Flex](https://fonts.google.com/specimen/Google+Sans+Flex) by Google, SIL Open Font License, loaded through [Fontsource](https://fontsource.org)
- Icons: [Lucide](https://lucide.dev), ISC License
- Animation: [Motion](https://motion.dev), MIT License
- All tile shapes and event artwork are original and drawn in code.
- GDG logo: the official Google Developer Groups logo files from gdg.community.dev, used unmodified. The symbol-only versions and the browser tab icon show the same artwork framed to the symbol.
- Past-event photos: GDG RVCE (Instagram @gdg_rvce and LinkedIn), cropped and resized. No third-party artwork.

This is a student project for a community design challenge. It is not an official Google website.

