// Mock team data. Every person here is invented. No real names, photos or contacts.

import type { Tone, VerticalId } from "./verticals";

export type Member = {
  name: string;
  role: string;
  vertical: VerticalId;
  group: "core" | "leads" | "members";
  bio: string;
  building: string; // the "currently building" line on each card
  tone: Exclude<Tone, "neutral">;
  links: { label: string; href: string }[];
};

const links = (handle: string) => [
  { label: "GitHub", href: `https://example.com/github/${handle}` },
  { label: "LinkedIn", href: `https://example.com/linkedin/${handle}` },
];

export const team: Member[] = [
  { name: "Meera Iyer", role: "Chapter Lead", vertical: "events", group: "core", tone: "blue", bio: "Keeps eight verticals pointed the same way. Third-year CSE.", building: "a calendar that nobody ignores", links: links("meera") },
  { name: "Farhan Ali", role: "Co-Lead", vertical: "dev", group: "core", tone: "red", bio: "Believes every idea deserves a weekend prototype.", building: "this very website", links: links("farhan") },
  { name: "Lavanya Reddy", role: "Community Manager", vertical: "events", group: "core", tone: "green", bio: "First person you meet at any GDG event, and the last to leave.", building: "a welcome kit for first-years", links: links("lavanya") },

  { name: "Rohan Kulkarni", role: "Development Lead", vertical: "dev", group: "leads", tone: "blue", bio: "Full-stack by day, design nitpicker by night.", building: "a component library for campus clubs", links: links("rohan") },
  { name: "Arjun Nair", role: "AI / ML Lead", vertical: "aiml", group: "leads", tone: "yellow", bio: "Reads papers for fun and reproduces them for sport.", building: "a tiny model that runs on a phone", links: links("arjun") },
  { name: "Tanvi Deshpande", role: "Cloud Lead", vertical: "cloud", group: "leads", tone: "blue", bio: "Has deployed more side projects than she can remember.", building: "one-command deploys for student apps", links: links("tanvi") },
  { name: "Diya Menon", role: "Research Lead", vertical: "research", group: "leads", tone: "green", bio: "Turns confusing papers into clear whiteboards.", building: "a reading list that actually gets read", links: links("diya") },
  { name: "Vikram Shetty", role: "CP Lead", vertical: "cp", group: "leads", tone: "red", bio: "Thinks in edge cases. Sleeps after the contest ends.", building: "a six-week problem ladder", links: links("vikram") },
  { name: "Nikhil Bhat", role: "Cybersecurity Lead", vertical: "security", group: "leads", tone: "red", bio: "Breaks things politely, then explains how to fix them.", building: "beginner CTF challenges", links: links("nikhil") },
  { name: "Sana Qureshi", role: "Open Source Lead", vertical: "oss", group: "leads", tone: "green", bio: "Has helped more first pull requests land than anyone on campus.", building: "a list of good first issues", links: links("sana") },
  { name: "Neha Joshi", role: "Events Lead", vertical: "events", group: "leads", tone: "yellow", bio: "Can find a free auditorium in any week of the semester.", building: "the Hack the Block run sheet", links: links("neha") },

  { name: "Ishaan Verma", role: "Android Developer", vertical: "dev", group: "members", tone: "green", bio: "Compose convert. Will show you his app.", building: "a mess menu app", links: links("ishaan") },
  { name: "Keerthi Gowda", role: "Frontend Developer", vertical: "dev", group: "members", tone: "yellow", bio: "Counts pixels so you do not have to.", building: "accessible form components", links: links("keerthi") },
  { name: "Aarav Gupta", role: "ML Engineer", vertical: "aiml", group: "members", tone: "blue", bio: "Happiest when the loss curve goes down.", building: "a notes summariser", links: links("aarav") },
  { name: "Zoya Khan", role: "Data Analyst", vertical: "aiml", group: "members", tone: "red", bio: "Asks what the data is actually saying.", building: "a campus energy dashboard", links: links("zoya") },
  { name: "Manas Pai", role: "Cloud Engineer", vertical: "cloud", group: "members", tone: "green", bio: "Automates anything he has done twice.", building: "starter templates for Firebase", links: links("manas") },
  { name: "Ritika Sharma", role: "Research Associate", vertical: "research", group: "members", tone: "yellow", bio: "Collects interesting questions.", building: "a survey of on-device models", links: links("ritika") },
  { name: "Varun Kamath", role: "Problem Setter", vertical: "cp", group: "members", tone: "blue", bio: "Writes problems that look easy.", building: "week three of the ladder", links: links("varun") },
  { name: "Siddharth Rao", role: "Security Analyst", vertical: "security", group: "members", tone: "yellow", bio: "Reads the fine print in every protocol.", building: "a web security checklist", links: links("siddharth") },
  { name: "Ananya Hebbar", role: "Maintainer", vertical: "oss", group: "members", tone: "blue", bio: "Reviews pull requests with kindness.", building: "docs for a club project", links: links("ananya") },
  { name: "Dhruv Malhotra", role: "Design and Media", vertical: "events", group: "members", tone: "red", bio: "Makes the posters you stop to read.", building: "the Hack the Block identity", links: links("dhruv") },
];

export const groups: { id: Member["group"]; title: string; note: string }[] = [
  { id: "core", title: "Core team", note: "The people steering the chapter this year." },
  { id: "leads", title: "Vertical leads", note: "One lead for each of the eight verticals." },
  { id: "members", title: "Members", note: "The builders behind every session." },
];
