import type { Metadata } from "next";
import { Suspense } from "react";
import { EventsExplorer } from "@/components/EventsExplorer";

export const metadata: Metadata = {
  title: "Events",
  description: "Workshops, hackathons, talks and community meetups from GDG on Campus RVCE.",
};

export default function EventsPage() {
  return (
    <div className="container-page py-12 sm:py-16">
      <h1 className="h-display">Events</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        See what is coming up, or switch to Memories to relive what we have already run. Filter by colour for
        the kind of event, or by shape for the vertical behind it.
      </p>

      <div className="mt-8">
        {/* Suspense is required because the explorer reads the URL's query string. */}
        <Suspense fallback={<p className="text-muted">Loading events…</p>}>
          <EventsExplorer />
        </Suspense>
      </div>
    </div>
  );
}
