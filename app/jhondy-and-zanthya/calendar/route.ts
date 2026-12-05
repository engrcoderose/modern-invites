import { venues, wedding } from "../data/wedding";

function escapeText(value: string) { return value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;"); }
function fold(line: string) {
  const chunks: string[] = [];
  let chunk = "";
  for (const character of line) {
    if (new TextEncoder().encode(chunk + character).length > 74) { chunks.push(chunk); chunk = " "; }
    chunk += character;
  }
  chunks.push(chunk);
  return chunks.join("\r\n");
}

export function GET() {
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Modern Invites//Jhondy and Zanthya//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT", "UID:jhondy-zanthya-20270118@moderninvites.com", "DTSTAMP:20261204T000000Z", "DTSTART:20270118T060000Z", `SUMMARY:${escapeText(`${wedding.title} Wedding`)}`, `LOCATION:${escapeText(`${venues[0].name}, ${venues[0].address}`)}`, `DESCRIPTION:${escapeText(`Ceremony at 2:00 PM Philippine Time. Reception: ${venues[1].name}, ${venues[1].address}. Reception time to be confirmed.`)}`, "END:VEVENT", "END:VCALENDAR", ""];
  return new Response(lines.map(fold).join("\r\n"), { headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="jhondy-and-zanthya-wedding.ics"' } });
}
