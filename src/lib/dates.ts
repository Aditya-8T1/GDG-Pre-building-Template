// Date helpers. Everything is formatted in Indian Standard Time,
// so the server and every visitor's browser print exactly the same text.

const TZ = "Asia/Kolkata";

const fmt = (opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-IN", { timeZone: TZ, ...opts });

export const dayOfMonth = (iso: string) => fmt({ day: "2-digit" }).format(new Date(iso));

export const shortMonth = (iso: string) => fmt({ month: "short" }).format(new Date(iso));

export const year = (iso: string) => fmt({ year: "numeric" }).format(new Date(iso));

// "Sat, 12 Dec 2026"
export const longDate = (iso: string) =>
  `${fmt({ weekday: "short" }).format(new Date(iso))}, ${dayOfMonth(iso).replace(/^0/, "")} ${shortMonth(iso)} ${year(iso)}`;

// "10:00 am" -> "10:00 AM"
export const time = (iso: string) =>
  fmt({ hour: "numeric", minute: "2-digit", hour12: true }).format(new Date(iso)).toUpperCase();

const weekday = (iso: string) => fmt({ weekday: "short" }).format(new Date(iso));

// Same day:  "2:00 PM to 4:30 PM IST"
// Overnight: "10:00 AM Sat to 10:00 AM Sun IST"
export const timeRange = (start: string, end: string) =>
  longDate(start) === longDate(end)
    ? `${time(start)} to ${time(end)} IST`
    : `${time(start)} ${weekday(start)} to ${time(end)} ${weekday(end)} IST`;
