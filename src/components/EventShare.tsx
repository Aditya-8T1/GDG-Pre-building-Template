"use client";

import { useState } from "react";
import { Printer, Share2 } from "lucide-react";

// Two small actions on an event page:
//   Share  -> opens the phone's share sheet, or copies the link on a computer
//   Poster -> opens the print dialog, where the page is laid out as a clean
//             poster that can be printed or saved as a PDF (see "@media print"
//             in globals.css)
// Nothing is sent anywhere by the site itself.
export function EventShare({ title }: { title: string }) {
  const [message, setMessage] = useState("");

  async function share() {
    const link = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url: link });
        return;
      }
      await navigator.clipboard.writeText(link);
      setMessage("Link copied");
    } catch {
      // The visitor closed the share sheet, or copying is blocked. Nothing to do.
      return;
    }
    window.setTimeout(() => setMessage(""), 2500);
  }

  return (
    <div className="no-print flex flex-wrap items-center gap-2">
      <button type="button" onClick={share} className="btn btn-outline">
        <Share2 className="size-4" aria-hidden /> Share
      </button>
      <button type="button" onClick={() => window.print()} className="btn btn-outline">
        <Printer className="size-4" aria-hidden /> Save as poster
      </button>
      {/* Announced by screen readers when the link is copied */}
      <span role="status" className="text-sm font-semibold text-green-t">
        {message}
      </span>
    </div>
  );
}
