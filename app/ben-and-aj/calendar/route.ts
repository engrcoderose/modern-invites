import { wedding } from "../data/wedding";

export function GET() {
  const calendar = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Modern Invites//Ben and AJ//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT",
    "UID:ben-and-aj-20270108@moderninvites.com", "DTSTAMP:20261203T000000Z",
    // The couple supplied the start and after-party time, but no event end time.
    "DTSTART:20270108T063000Z",
    `SUMMARY:${wedding.title} Wedding`,
    `LOCATION:${wedding.ceremony}\\, ${wedding.ceremonyLocation}`,
    "DESCRIPTION:Entrance 2:30 PM. Ceremony 3:00 PM.\\n",
    ` Reception: ${wedding.reception}.\\n`,
    " All times are Philippine Time (UTC+8).",
    "END:VEVENT", "END:VCALENDAR", "",
  ].join("\r\n");
  return new Response(calendar, { headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="ben-and-aj-wedding.ics"' } });
}
