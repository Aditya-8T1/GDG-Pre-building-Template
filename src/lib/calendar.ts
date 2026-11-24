import type { GdgEvent } from "@/data/events";
import { site } from "@/data/site";

// Builds a calendar file (.ics) for one event. Every calendar app can open this
// format: Google Calendar, Apple Calendar, Outlook and the ones on phones.
// The file is made in the browser when the button is pressed; nothing is uploaded.

// Calendar files want times in UTC written as 20261212T043000Z.
const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

// Commas, semicolons and line breaks have a special meaning in the format.
const clean = (text: string) => text.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");

export function calendarFile(event: GdgEvent, pageUrl: string): string {
  const place = event.mode === "Online" ? `${event.venue} (online)` : `${event.venue}, RV College of Engineering, Bengaluru`;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//GDG on Campus RVCE//Events//EN",
    "BEGIN:VEVENT",
    `UID:${event.slug}@gdg-rvce`,
    `DTSTAMP:${stamp(event.start)}`,
    `DTSTART:${stamp(event.start)}`,
    `DTEND:${stamp(event.end)}`,
    `SUMMARY:${clean(`${event.title} (${site.name})`)}`,
    `LOCATION:${clean(place)}`,
    `DESCRIPTION:${clean(`${event.summary}\n\n${pageUrl}`)}`,
    `URL:${pageUrl}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

// Hands the file to the browser as a download.
export function downloadCalendarFile(event: GdgEvent) {
  const file = new Blob([calendarFile(event, window.location.href)], { type: "text/calendar" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = `${event.slug}.ics`;
  link.click();
  URL.revokeObjectURL(link.href);
}
