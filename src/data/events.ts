// Mock event data. All names, people and links here are made up.
// Later, a real backend can return the same shape and no page needs to change.

import type { EventTypeId, VerticalId } from "./verticals";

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
  // Only past events have a recap.
  // "gallery" lists photo captions. Each one is a slot waiting for a real photo.
  recap?: { headline: string; body: string; highlights: string[]; gallery: string[] };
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
  {
    slug: "study-jam-night",
    title: "Study Jam Night",
    type: "community",
    vertical: "cloud",
    start: "2026-11-06T18:00:00+05:30",
    end: "2026-11-07T06:00:00+05:30",
    venue: "CSE Block",
    mode: "In person",
    summary: "An all-night build session for Google Cloud skill badges.",
    about: [
      "One night, a hall full of laptops, and a shared goal of finishing the Cloud skill badges together.",
    ],
    agenda: [
      { time: "6:00 PM", label: "Kick-off" },
      { time: "12:00 AM", label: "Midnight demos" },
      { time: "6:00 AM", label: "Wrap-up" },
    ],
    speakers: [{ name: "Tanvi Deshpande", role: "Cloud vertical" }],
    registerUrl: "https://example.com/register/study-jam-night",
    recap: {
      headline: "One night, forty projects",
      body: "What started as a quiet badge session turned into a room-wide build night. By sunrise there were forty small projects on the wall and a queue for the demo screen.",
      highlights: [
        "Forty projects demoed before breakfast",
        "First-years shipped more than half of them",
        "The 3 AM debugging table became its own event",
      ],
      gallery: ["Kick-off, 6 PM", "The demo wall", "3 AM debugging table", "Midnight demos", "Sunrise wrap-up"],
    },
  },
  {
    slug: "git-from-zero",
    title: "Git and GitHub from Zero",
    type: "workshop",
    vertical: "dev",
    start: "2026-10-10T14:00:00+05:30",
    end: "2026-10-10T16:00:00+05:30",
    venue: "Lab 3, CSE Block",
    mode: "In person",
    summary: "Commits, branches and pull requests, without the fear.",
    about: [
      "A slow, friendly introduction to version control for people who have only ever emailed zip files.",
    ],
    agenda: [
      { time: "2:00 PM", label: "What Git actually does" },
      { time: "2:30 PM", label: "Branches and merges" },
      { time: "3:15 PM", label: "Your first pull request" },
    ],
    speakers: [{ name: "Rohan Kulkarni", role: "Development vertical" }],
    registerUrl: "https://example.com/register/git-from-zero",
    recap: {
      headline: "Everyone left with a merged pull request",
      body: "We ended the session with a shared repository where every attendee added their name through a pull request. Merge conflicts included, on purpose.",
      highlights: ["A full lab on a Saturday", "Every attendee merged a PR", "Cheat sheet shared afterwards"],
      gallery: ["A full lab", "First merge conflict", "The shared repository", "Cheat sheets"],
    },
  },
  {
    slug: "compose-camp",
    title: "Compose Camp",
    type: "workshop",
    vertical: "dev",
    start: "2026-09-19T10:00:00+05:30",
    end: "2026-09-19T15:00:00+05:30",
    venue: "Lab 1, ECE Block",
    mode: "In person",
    summary: "Build your first Android app with Jetpack Compose in a day.",
    about: ["A full-day camp that goes from installing Android Studio to a working app on your own phone."],
    agenda: [
      { time: "10:00 AM", label: "Setup and Kotlin basics" },
      { time: "12:00 PM", label: "Layouts in Compose" },
      { time: "2:00 PM", label: "State and navigation" },
    ],
    speakers: [{ name: "Ishaan Verma", role: "Development vertical" }],
    registerUrl: "https://example.com/register/compose-camp",
    recap: {
      headline: "Thirty phones, thirty first apps",
      body: "By the afternoon the room was passing phones around to try each other's apps. A few of them have kept building since.",
      highlights: ["Apps running on real devices", "Mentors from three verticals", "Follow-up sessions requested"],
      gallery: ["Setup hour", "First app on a phone", "Passing phones around", "Mentors at work"],
    },
  },
  {
    slug: "paper-to-code",
    title: "From Paper to Code",
    type: "talk",
    vertical: "aiml",
    start: "2026-09-05T17:00:00+05:30",
    end: "2026-09-05T18:00:00+05:30",
    venue: "Google Meet",
    mode: "Online",
    summary: "How to turn a machine learning paper into something that runs.",
    about: ["A practical talk on reading a paper for its method, finding the missing details, and reproducing the result."],
    agenda: [
      { time: "5:00 PM", label: "Reading for the method" },
      { time: "5:25 PM", label: "Live reproduction" },
      { time: "5:50 PM", label: "Questions" },
    ],
    speakers: [{ name: "Arjun Nair", role: "AI / ML vertical" }],
    registerUrl: "https://example.com/register/paper-to-code",
    recap: {
      headline: "A paper reproduced live, bugs and all",
      body: "The demo broke twice, which turned out to be the most useful part. The notebook is shared with everyone who attended.",
      highlights: ["Live reproduction on stream", "Notebook shared", "Led to the Paper Reading Club"],
      gallery: ["The paper", "Live notebook", "Questions"],
    },
  },
  {
    slug: "orientation-26",
    title: "Orientation 26",
    type: "community",
    vertical: "events",
    start: "2026-08-22T16:00:00+05:30",
    end: "2026-08-22T18:00:00+05:30",
    venue: "Main Auditorium",
    mode: "In person",
    summary: "Meet the verticals, meet the team, and find where you fit.",
    about: ["The first event of the year. Every vertical gets five minutes on stage, and then the floor opens up."],
    agenda: [
      { time: "4:00 PM", label: "Welcome" },
      { time: "4:20 PM", label: "Eight verticals, five minutes each" },
      { time: "5:15 PM", label: "Open floor" },
    ],
    speakers: [{ name: "Meera Iyer", role: "Chapter lead" }],
    registerUrl: "https://example.com/register/orientation-26",
    recap: {
      headline: "A full auditorium to start the year",
      body: "Eight verticals pitched what they do, and the open floor afterwards ran an hour over. Most of this year's projects began as conversations that evening.",
      highlights: ["All eight verticals on stage", "Open floor ran an hour over", "New members across every branch"],
      gallery: ["A full auditorium", "Vertical pitches", "The open floor", "New members", "The team"],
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
