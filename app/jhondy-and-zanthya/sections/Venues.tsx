import { MapPin } from "lucide-react";
import { venues, wedding } from "../data/wedding";
import Reveal from "../components/Reveal";

export default function Venues() {
  const date = new Date(wedding.date);
  const day = new Intl.DateTimeFormat("en", { day: "2-digit", timeZone: "Asia/Manila" }).format(date);
  const month = new Intl.DateTimeFormat("en", { month: "long", timeZone: "Asia/Manila" }).format(date);
  return <section id="the-day" aria-labelledby="jz-day-title" className="jz-paper jz-paper-rails relative px-6 py-20 sm:px-12 sm:py-28"><div className="relative mx-auto grid max-w-5xl items-start gap-12 md:grid-cols-[.85fr_1.15fr] md:gap-20">
    <Reveal className="text-center"><h2 id="jz-day-title" className="jz-heading">Where we’ll<br />celebrate</h2><div className="jz-date-ticket mx-auto mt-9 flex max-w-[260px] flex-col items-center px-8 py-8"><span className="text-base">{month}</span><span className="jz-date-number my-3">{day}</span><span className="text-base">2027</span><span className="mt-5 text-sm italic">{wedding.day} in Tagum City</span></div></Reveal>
    <div className="space-y-10">{venues.map((venue,index) => <Reveal key={venue.name} delay={index*100} className="jz-venue border-b pb-9"><h3 className="jz-script text-4xl">{venue.title}</h3><p className="mt-4 text-sm">{venue.time}{index===0 && " · Philippine Time"}</p><p className="mt-4 text-xl leading-8">{venue.name}</p><p className="mt-2 text-sm italic leading-6">{venue.description}</p><p className="mt-3 text-base leading-8">{venue.address}</p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.mapsQuery)}`} target="_blank" rel="noreferrer" className="jz-text-link mt-4 inline-flex min-h-11 items-center gap-2 text-sm"><MapPin size={15} aria-hidden="true" />View map<span className="sr-only"> for {venue.name} (opens in a new tab)</span></a></Reveal>)}</div>
  </div></section>;
}
