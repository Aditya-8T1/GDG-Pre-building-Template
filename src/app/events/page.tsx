import type { Metadata } from "next";
import { Suspense } from "react";
import { PageTransition } from "@/components/PageTransition";
import { EventsExplorer } from "@/components/EventsExplorer";

export const metadata: Metadata = {
  title: "Events",
  description: "Workshops, hackathons, talks and community meetups from GDG on Campus RVCE.",
};

export default function EventsPage() {
  return (
    <PageTransition>
    <div className="container-page py-10 sm:py-12">
      <h1 className="enter h-display">Events</h1>
      <p className="enter mt-4 max-w-xl text-lg text-muted" style={{ "--i": 1 } as React.CSSProperties}>
        See what is coming up, or switch to Memories to relive what we have already run.
      </p>

      <div className="mt-6">
        {/* Suspense is required because the explorer reads the URL's query string. */}
        <Suspense fallback={<p className="text-muted">Loading events…</p>}>
          <EventsExplorer />
        </Suspense>
      </div>
    </div>
    </PageTransition>
  );
}
