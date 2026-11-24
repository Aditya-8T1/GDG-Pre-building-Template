// Event data. Upcoming events are invented sample content; the past events are
// real GDG RVCE events (see the note above them). All links are placeholders.
// Later, a real backend can return the same shape and no page needs to change.

import type { EventTypeId, VerticalId } from "./verticals";

export type Photo = { caption: string; src?: string };

export type GdgEvent = {
  slug: string;
  title: string;
  type: EventTypeId;
  vertical: VerticalId;
  start: string; // ISO date with the IST offset
  end: string;
  venue: string;
  mode: "In person" | "Online";
  summary: string;
  about: string[];
  agenda: { time: string; label: string }[];
  speakers: { name: string; role: string }[];
  bring?: string[];
  registerUrl: string;
  // Only past events have a recap. A gallery item without "src" shows
  // generated artwork in the event's colour and shape instead of a photo.
  recap?: { headline: string; body: string; highlights: string[]; gallery: Photo[] };
};

export const events: GdgEvent[] = [
  {
    slug: "hack-the-block",
    title: "Hack the Block",
    type: "hackathon",
    vertical: "dev",
    start: "2026-12-12T10:00:00+05:30",
    end: "2026-12-13T10:00:00+05:30",
    venue: "Main Auditorium",
    mode: "In person",
    summary: "24 hours, one campus, and whatever you can build by sunrise.",
    about: [
      "Hack the Block is our biggest event of the year. Teams of two to four get 24 hours to build something real, with mentors from every vertical on the floor through the night.",
      "You do not need a finished idea to sign up. Problem statements open at kick-off, and there is a beginner track for first-time hackers.",
    ],
    agenda: [
      { time: "10:00 AM", label: "Check-in and team formation" },
      { time: "11:00 AM", label: "Kick-off and problem statements" },
      { time: "9:00 PM", label: "Mentor rounds and midnight snacks" },
      { time: "8:00 AM", label: "Code freeze" },
      { time: "8:30 AM", label: "Demos and closing" },
    ],
    speakers: [
      { name: "Meera Iyer", role: "Opening keynote" },
      { name: "Rohan Kulkarni", role: "Head mentor" },
    ],
    bring: ["Laptop and charger", "College ID", "A teammate, or find one there"],
    registerUrl: "https://example.com/register/hack-the-block",
  },
  {
    slug: "firebase-101",
    title: "Firebase 101",
    type: "workshop",
    vertical: "cloud",
    start: "2026-12-18T14:00:00+05:30",
    end: "2026-12-18T16:30:00+05:30",
    venue: "Lab 3, CSE Block",
    mode: "In person",
    summary: "Go from an empty folder to a live app with login and a database.",
    about: [
      "A hands-on session where everyone builds the same small app: sign in with Google, save notes to Firestore, and deploy it with one command.",
      "No backend experience needed. If you can write a little JavaScript, you can follow along.",
    ],
    agenda: [
      { time: "2:00 PM", label: "Project setup" },
      { time: "2:30 PM", label: "Authentication" },
      { time: "3:15 PM", label: "Firestore basics" },
      { time: "4:00 PM", label: "Deploy and Q&A" },
    ],
    speakers: [{ name: "Tanvi Deshpande", role: "Cloud vertical" }],
    bring: ["Laptop with Node.js installed", "A Google account"],
    registerUrl: "https://example.com/register/firebase-101",
  },
  {
    slug: "intro-to-gemini-api",
    title: "Intro to the Gemini API",
    type: "talk",
    vertical: "aiml",
    start: "2026-12-22T18:00:00+05:30",
    end: "2026-12-22T19:00:00+05:30",
    venue: "Google Meet",
    mode: "Online",
    summary: "What the API can do, what it costs, and three demos you can copy.",
    about: [
      "A one-hour online talk covering prompts, structured output and images, with live demos instead of slides wherever possible.",
      "The session is recorded and the code is shared afterwards.",
    ],
    agenda: [
      { time: "6:00 PM", label: "How the API works" },
      { time: "6:20 PM", label: "Three live demos" },
      { time: "6:45 PM", label: "Questions" },
    ],
    speakers: [{ name: "Arjun Nair", role: "AI / ML vertical" }],
    registerUrl: "https://example.com/register/intro-to-gemini-api",
  },
  {
    slug: "open-source-night",
    title: "Open Source Night",
    type: "community",
    vertical: "oss",
    start: "2027-01-08T17:30:00+05:30",
    end: "2027-01-08T20:00:00+05:30",
    venue: "Seminar Hall, CSE Block",
    mode: "In person",
    summary: "Make your first pull request with someone sitting next to you.",
    about: [
      "An evening for first-time contributors. We pick a handful of friendly projects, pair you with someone who has contributed before, and stay until your pull request is open.",
      "Bring a friend. Chai is on us.",
    ],
    agenda: [
      { time: "5:30 PM", label: "Git refresher" },
      { time: "6:00 PM", label: "Pick an issue" },
      { time: "6:15 PM", label: "Pair up and build" },
      { time: "7:45 PM", label: "Show what you shipped" },
    ],
    speakers: [{ name: "Sana Qureshi", role: "Open Source vertical" }],
    bring: ["Laptop with Git installed", "A GitHub account"],
    registerUrl: "https://example.com/register/open-source-night",
  },
  {
    slug: "cp-ladder-kickoff",
    title: "CP Ladder Kick-off",
    type: "workshop",
    vertical: "cp",
    start: "2027-01-15T16:00:00+05:30",
    end: "2027-01-15T18:00:00+05:30",
    venue: "Lab 5, ISE Block",
    mode: "In person",
    summary: "A six-week problem ladder, starting from the very first rung.",
    about: [
      "The ladder is a set of problems that get slightly harder every week. This session covers how it works and solves the first few together.",
      "Built for people who have never done a contest. Experienced folks are welcome as mentors.",
    ],
    agenda: [
      { time: "4:00 PM", label: "How the ladder works" },
      { time: "4:20 PM", label: "Solving week one together" },
      { time: "5:30 PM", label: "Mini contest" },
    ],
    speakers: [{ name: "Vikram Shetty", role: "CP vertical" }],
    registerUrl: "https://example.com/register/cp-ladder-kickoff",
  },
  {
    slug: "paper-reading-club",
    title: "Paper Reading Club",
    type: "talk",
    vertical: "research",
    start: "2027-01-21T17:00:00+05:30",
    end: "2027-01-21T18:15:00+05:30",
    venue: "Library Discussion Room",
    mode: "In person",
    summary: "One paper, read slowly, explained by people who struggled with it first.",
    about: [
      "Each session takes a single well-known paper and walks through it section by section. You will leave knowing how to read the next one yourself.",
    ],
    agenda: [
      { time: "5:00 PM", label: "Why this paper matters" },
      { time: "5:15 PM", label: "Walkthrough" },
      { time: "6:00 PM", label: "Open discussion" },
    ],
    speakers: [{ name: "Diya Menon", role: "Research vertical" }],
    registerUrl: "https://example.com/register/paper-reading-club",
  },
  {
    slug: "capture-the-flag-101",
    title: "Capture the Flag 101",
    type: "hackathon",
    vertical: "security",
    start: "2027-01-30T10:00:00+05:30",
    end: "2027-01-30T16:00:00+05:30",
    venue: "Lab 2, CSE Block",
    mode: "In person",
    summary: "A beginner CTF with hints, walkthroughs and zero judgement.",
    about: [
      "Six hours of small security puzzles across web, crypto and forensics. Every challenge has hints, and we walk through the solutions at the end.",
    ],
    agenda: [
      { time: "10:00 AM", label: "Tools setup" },
      { time: "10:30 AM", label: "Challenges open" },
      { time: "3:00 PM", label: "Scoreboard freeze" },
      { time: "3:15 PM", label: "Solution walkthroughs" },
    ],
    speakers: [{ name: "Nikhil Bhat", role: "Cybersecurity vertical" }],
    bring: ["Laptop", "Curiosity about how things break"],
    registerUrl: "https://example.com/register/capture-the-flag-101",
  },

  // ---------- Past events ----------
  // These five are real GDG RVCE events. The photos come from the chapter's own
  // Instagram and LinkedIn posts, and the numbers are the ones those posts give.
  // Exact times and some agenda details were not in the posts and are approximate.
  // No student or speaker is named here.
  {
    slug: "sip-2026",
    title: "SIP 2026 Club Showcase",
    type: "community",
    vertical: "events",
    start: "2026-08-28T10:00:00+05:30",
    end: "2026-08-28T16:00:00+05:30",
    venue: "Seminar halls",
    mode: "In person",
    summary: "Our part of the Student Induction Programme: first-years meet GDG RVCE for the first time.",
    about: [
      "Every year the Student Induction Programme gives each club a day with the new batch. Ours was a full day of short sessions on Google technologies, hands-on activities and a lot of questions about how to join.",
    ],
    agenda: [
      { time: "10:00 AM", label: "Welcome to GDG RVCE" },
      { time: "11:00 AM", label: "Google tech, the short version" },
      { time: "1:30 PM", label: "Challenges and activities" },
      { time: "3:30 PM", label: "Meet the team" },
    ],
    speakers: [{ name: "GDG RVCE Core Team", role: "Hosts" }],
    registerUrl: "https://example.com/register/sip-2026",
    recap: {
      headline: "350 sign-ups, 91% showed up",
      body: "Every slot was booked before the day started, and almost everyone who registered came. It was the strongest start to a year the chapter has had.",
      highlights: ["350+ registrations", "Every slot fully booked", "91% attendance"],
      gallery: [
        { caption: "The whole room, at the end of the day", src: "/events/sip-2026/sip-group.webp" },
        { caption: "A packed hall", src: "/events/sip-2026/sip-hall.webp" },
        { caption: "New friends, first week", src: "/events/sip-2026/sip-hands.webp" },
      ],
    },
  },
  {
    slug: "devsprint-26",
    title: "DevSprint '26",
    type: "workshop",
    vertical: "aiml",
    start: "2026-04-18T14:00:00+05:30",
    end: "2026-04-18T17:00:00+05:30",
    venue: "Seminar halls",
    mode: "In person",
    summary: "Four hands-on sessions to get students ready for Solutions Challenge 2026.",
    about: [
      "A series of four sessions built around one idea: the best way to learn is to build. Each one took a single skill from zero to something you could use in a hackathon the same week.",
    ],
    agenda: [
      { time: "Session 1", label: "Ok Google, Build My AI: RAG and real use cases" },
      { time: "Session 2", label: "Vibe Coding Done Right: AI help without losing control" },
      { time: "Session 3", label: "How to Win a Hackathon: research and pitching" },
      { time: "Session 4", label: "Build Fast, Ship Secure: keeping your GitHub clean" },
    ],
    speakers: [{ name: "GDG RVCE Core Team", role: "Hosts" }],
    registerUrl: "https://example.com/register/devsprint-26",
    recap: {
      headline: "Four sessions, 200+ builders",
      body: "Development, discussions and goodies. People came for one session and stayed for the series, and a good number of them went on to enter Solutions Challenge 2026.",
      highlights: ["4 hands-on sessions", "200+ participants", "Built for Solutions Challenge 2026"],
      gallery: [
        { caption: "A full hall for the last session", src: "/events/devsprint-26/devsprint-audience.webp" },
        { caption: "Everyone, at the wrap", src: "/events/devsprint-26/devsprint-group.webp" },
        { caption: "Design-first apps with Stitch", src: "/events/devsprint-26/devsprint-stitch.webp" },
        { caption: "Meeting Antigravity", src: "/events/devsprint-26/devsprint-antigravity.webp" },
        { caption: "Ok Google, build my AI", src: "/events/devsprint-26/devsprint-hall.webp" },
      ],
    },
  },
  {
    slug: "cloud-study-jams",
    title: "Google Cloud Study Jams 2025-26",
    type: "workshop",
    vertical: "cloud",
    start: "2026-04-22T16:00:00+05:30",
    end: "2026-04-22T18:00:00+05:30",
    venue: "Amphitheatre",
    mode: "In person",
    summary: "Weeks of Google Cloud Skills Boost labs, ending in certificates and a pile of merch.",
    about: [
      "Participants worked through Google Cloud Skills Boost labs over several weeks, covering cloud computing, AI and ML, data engineering and cloud-native tools. We finished outdoors, handing out merch to everyone who saw it through.",
      "Thanks to Google for Developers for the GCP credits that made it possible.",
    ],
    agenda: [
      { time: "Weeks 1-4", label: "Skills Boost labs, at your own pace" },
      { time: "Final day", label: "Wrap-up and merch handout" },
    ],
    speakers: [{ name: "GDG RVCE Cloud Team", role: "Facilitators" }],
    registerUrl: "https://example.com/register/cloud-study-jams",
    recap: {
      headline: "98 certifications, and the merch to prove it",
      body: "Finishing a Study Jam takes weeks of steady work. Fifty-four people went all the way, and the wrap-up ended with bottles, shirts, stickers and backpacks going round the amphitheatre.",
      highlights: ["98 certifications earned", "20 skill badges each for top finishers", "54 top performers recognised"],
      gallery: [
        { caption: "The finishers", src: "/events/cloud-study-jams/cloud-group.webp" },
        { caption: "Before the handout", src: "/events/cloud-study-jams/cloud-briefing.webp" },
        { caption: "The merch, waiting", src: "/events/cloud-study-jams/cloud-merch.webp" },
      ],
    },
  },
  {
    slug: "vision-2047",
    title: "VISION 2047 Hackathon",
    type: "hackathon",
    vertical: "dev",
    start: "2025-12-12T09:00:00+05:30",
    end: "2025-12-13T18:00:00+05:30",
    venue: "Labs and seminar halls",
    mode: "In person",
    summary: "India's first web-series-based national hackathon, Karnataka edition, organised by GDG RVCE.",
    about: [
      "A national-level hackathon with a 1 lakh rupee prize pool, powered by FlairXNetworks. It ran in two phases: an online screening round, then a two-day final on campus with building and pitching.",
      "During screening, GDG RVCE volunteers were each paired with teams as their point of contact.",
    ],
    agenda: [
      { time: "Phase 1", label: "Online screening round" },
      { time: "Day 1", label: "On-campus final: build" },
      { time: "Day 2", label: "Pitching and results" },
    ],
    speakers: [{ name: "GDG RVCE Core Team", role: "Organisers" }],
    registerUrl: "https://example.com/register/vision-2047",
    recap: {
      headline: "800 students, one final on our campus",
      body: "The Karnataka edition drew entries from across the country. The best teams spent two days on campus building and pitching, with our volunteers running the floor.",
      highlights: ["800+ participants", "Two-phase format", "₹1 lakh prize pool"],
      gallery: [
        { caption: "The team behind it", src: "/events/vision-2047/vision-group.webp" },
        { caption: "Day one, heads down", src: "/events/vision-2047/vision-crowd.webp" },
        { caption: "Volunteers on the floor", src: "/events/vision-2047/vision-team.webp" },
        { caption: "Opening ceremony", src: "/events/vision-2047/vision-lamp.webp" },
      ],
    },
  },
  {
    slug: "gateway-to-gsoc",
    title: "Gateway to GSoC",
    type: "talk",
    vertical: "oss",
    start: "2024-12-26T14:00:00+05:30",
    end: "2024-12-26T16:00:00+05:30",
    venue: "Auditorium",
    mode: "In person",
    summary: "How to get into Google Summer of Code, from two people who have done it.",
    about: [
      "A talk for first and second years on open source and on cracking Google Summer of Code, with live open-source contributions on screen.",
    ],
    agenda: [
      { time: "2:00 PM", label: "What is open source?" },
      { time: "2:40 PM", label: "What is Google Summer of Code?" },
      { time: "3:20 PM", label: "A live contribution" },
      { time: "3:45 PM", label: "Questions" },
    ],
    speakers: [{ name: "GSoC Contributors", role: "Guest speakers" }],
    registerUrl: "https://example.com/register/gateway-to-gsoc",
    recap: {
      headline: "A room full of future contributors",
      body: "The hall filled with first and second years, and the questions ran long after the last slide. Several people opened their first pull request that week.",
      highlights: ["Live open-source contributions", "Aimed at first and second years", "Q&A ran over time"],
      gallery: [
        { caption: "Your gateway to GSoC", src: "/events/gateway-to-gsoc/gsoc-stage.webp" },
        { caption: "Taking notes", src: "/events/gateway-to-gsoc/gsoc-audience.webp" },
        { caption: "What is Google Summer of Code?", src: "/events/gateway-to-gsoc/gsoc-what.webp" },
      ],
    },
  },
];

export function getEvent(slug: string): GdgEvent | undefined {
  return events.find((e) => e.slug === slug);
}

export function isPast(event: GdgEvent, now: number): boolean {
  return new Date(event.end).getTime() < now;
}

/** True while the event is running: it has started and not yet ended. */
export function isLive(event: GdgEvent, now: number): boolean {
  return new Date(event.start).getTime() <= now && !isPast(event, now);
}

// Soonest first.
export function upcomingEvents(now: number): GdgEvent[] {
  return events
    .filter((e) => !isPast(e, now))
    .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
}

// Most recent first.
export function pastEvents(now: number): GdgEvent[] {
  return events
    .filter((e) => isPast(e, now))
    .sort((a, b) => new Date(b.start).getTime() - new Date(a.start).getTime());
}
