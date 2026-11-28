# Design note

**GDG on Campus RVCE, Interface Unlocked entry** · Live: https://gdg-rvce.vercel.app · Design system: https://gdg-rvce.vercel.app/design-system

## The idea: many parts, one community

A GDG chapter is a set of small teams that only make sense together. The site says that with one building block, a rounded tile, and two rules.

- **Colour is the kind of event.** Blue is a workshop, red a hackathon, yellow a talk, green a community meetup.
- **Shape is the vertical.** Each of the eight verticals has its own shape: a square for Development, a circle for AI / ML, a dome for Cloud, and so on.

Every event is therefore one tile. Firebase 101 is a blue dome, a Cloud workshop. That one tile is its icon in lists, its filter on the Events page, its badge on the organiser's portrait, and the source of its cover artwork. A visitor learns the system once, on the home page, and can then read every other page at a glance.

## Why this suits the community

Students come to a chapter site with two questions: what is happening, and where do I fit. The two rules answer exactly those. The tone stays that of a student club: plain sentences, real details such as time and room, and nothing that sounds like a product launch.

## Colour

The four Google colours are the only hues on the site, and they always mean something. At full strength they appear only on tiles and artwork. Text uses a darker shade of each on light backgrounds and a lighter shade on dark ones, and every text and background pair passes WCAG AA in both themes. Colour is never the only signal: each tile sits beside its name. The dark theme uses a near-black page with tinted panels instead of inverting the light one.

## Type

One family, Google Sans Flex, Google's open-source typeface. Headings switch on its roundness setting, which rounds the ends of each stroke so the letters echo the tile corners. Body text keeps it off for easy reading. The full stops in the home headline are tiles, so the building block is part of the type itself.

## Layout and components

There are no shadows and no gradients. Depth comes from flat colour, thin lines and one large corner radius. The same small set of parts builds every page: tile, card, tinted panel, tag, button, underlined link, initials avatar and generated cover. All of them read their colours from one token file, which is what makes the light and dark themes and any later rebrand cheap.

## Motion

Motion repeats the idea: parts come together. The hero mosaic solves itself like a sliding puzzle. On the home page the eight vertical tiles start scattered and line up as the visitor scrolls, and drift apart again on the way back. An event's tile travels from the list into the header of its page. Only position, rotation, scale and opacity are animated, so pages stay smooth on phones, and everything is still when the device asks for reduced motion.

## How the GDG brand guidelines were followed

| Guideline | What the site does |
| --- | --- |
| Use the four Google colours consistently, with readable text | Each colour has one meaning across all pages; contrast checked in both themes |
| Use the official logo exactly as supplied | The navbar and browser tab use the official GDG logo files published on gdg.community.dev, unmodified, with the light or dark version chosen by theme. The logo is never redrawn or recoloured, and no tile arrangement imitates it |
| Use the official chapter name | "GDG on Campus RVCE" everywhere, in one place in the code |
| Open, friendly, developer-focused tone; not an official Google product | Plain student-club wording; the footer states that this is not an official Google website |
| No third-party logos; credit fonts, icons and images | The only logo is GDG's own. Font, icons, animation library, logo and event photos are credited in the README; all other artwork is drawn in code |
| Sample content only, no tracking | Upcoming events, team members and links are invented. The five past events are real GDG RVCE events, with photos from the chapter's own Instagram and LinkedIn, used with the lead's permission and with no one named. No analytics, counters, attendee lists, comments or chat |

## Quality

Responsive from 375 px phones to desktop. Keyboard reachable, with visible focus, a skip link and labelled controls. An automated axe audit reports no WCAG 2.1 AA issues on any page in either theme. Built with Next.js and Tailwind CSS as static pages with no backend.
