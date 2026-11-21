import type { Metadata } from "next";
import { TeamExplorer } from "@/components/TeamExplorer";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Team",
  description: "Meet the students who run GDG on Campus RVCE.",
};

export default function TeamPage() {
  return (
    <div className="container-page py-12 sm:py-16">
      <h1 className="h-display">Team</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        The students who plan the sessions, review the pull requests and book the auditorium. The small tile on each card
        shows their vertical.
      </p>

      <div className="mt-8">
        <TeamExplorer />
      </div>

      <section className="card mt-16 flex flex-wrap items-center justify-between gap-5 bg-yellow-soft p-6 sm:p-8">
        <div>
          <h2 className="h-section">Want to be on this page?</h2>
          <p className="mt-1 text-muted">Every vertical takes new members at the start of each semester.</p>
        </div>
        <a href={site.joinUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
          Join the community
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </section>
    </div>
  );
}
