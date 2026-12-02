import { wedding } from "../data/wedding";

export function downloadCalendar() {
  const calendar = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Modern Invites//Bernie and Glenna//EN", "BEGIN:VEVENT", "UID:bernie-glenna-20270110@moderninvites.com", "DTSTAMP:20261202T000000Z", "DTSTART:20270110T050000Z", `SUMMARY:${wedding.names} Wedding`, "LOCATION:St. Francis Xavier Parish Church\\, Buntay\\, Abuyog\\, Leyte", "DESCRIPTION:Please arrive by 12:30 PM Philippine time. Reception follows at Judge Eliseo Nitafan Lopez Function Hall\\, Abuyog Academy\\, Bito\\, Abuyog\\, Leyte.", "END:VEVENT", "END:VCALENDAR"].map((line) => line.match(/.{1,70}/g)?.join("\r\n ") ?? line).join("\r\n") + "\r\n";
  const url = URL.createObjectURL(new Blob([calendar], { type: "text/calendar;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "bernie-and-glenna-wedding.ics";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
