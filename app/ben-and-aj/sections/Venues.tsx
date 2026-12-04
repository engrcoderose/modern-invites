import Image from "next/image";
import StationeryFrame from "../components/StationeryFrame";
import { CalendarDays, Clock3, MapPin } from "lucide-react";
import { wedding } from "../data/wedding";
import { photos } from "../data/media";
import { BrownFlower2 } from "../data/artwork";
import { venueIllustrations } from "../data/venue-media";
import Reveal from "../components/Reveal";
import AmbientArtwork from "../components/motion/AmbientArtwork";

const venues = [
  {id:"ceremony",title:"The ceremony",name:wedding.ceremony,location:"Tagaytay",time:`Entrance ${wedding.entrance} · Ceremony ${wedding.ceremonyTime}`,query:`${wedding.ceremony} Tagaytay`,image:venueIllustrations.ceremony},
  {id:"reception",title:"The reception",name:wedding.reception,location:"The celebration continues",time:"Cocktails at 5:00 PM",query:wedding.reception,image:venueIllustrations.reception},
];

export default function Venues() {
  return (
    <section id="location" aria-labelledby="location-title" className="relative isolate overflow-hidden bg-[rgb(var(--ba-olive-shadow))] px-5 py-20 sm:px-8 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Image src={photos.venue.src} alt="" fill quality={85} sizes="100vw" className="ba-photograph object-cover" style={{ objectPosition: photos.venue.position }} />
        <div className="absolute inset-0 bg-[rgb(var(--ba-chocolate))]/75" />
      </div>
      <Reveal className="mx-auto mb-10 max-w-3xl text-center text-[rgb(var(--ba-ivory))] sm:mb-14">
        <AmbientArtwork className="mx-auto mb-4 w-40 sm:w-48"><Image src={BrownFlower2} alt="" sizes="192px" className="h-auto w-full" /></AmbientArtwork>
        <h2 id="location-title" className="font-imperial text-[clamp(3.25rem,8vw,6rem)] leading-tight">The Wedding Venue</h2>
        <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-lg bg-black/30 px-5 py-3 sm:px-7">
          <CalendarDays size={18} aria-hidden="true" className="hidden sm:block" /><span className="text-sm uppercase tracking-[.2em]">Friday</span><time dateTime={wedding.dateISO} className="font-instrumentSerif text-2xl">{wedding.dateDisplay}</time>
        </div>
      </Reveal>
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:gap-8">
        {venues.map((venue,index) => (
          <Reveal key={venue.id} delay={index*.14} className="h-full">
            <article className="ba-venue-card ba-hover-card ba-stationery ba-ivory-paper relative isolate flex h-full flex-col rounded-[2px] px-6 pb-8 pt-8 text-center text-[rgb(var(--ba-ink))] shadow-[0_20px_60px_-30px_#211b1480] sm:px-8 sm:pb-10 sm:pt-10">
              <StationeryFrame />
              <h3 className="mb-6 font-imperial text-4xl leading-tight text-[rgb(var(--ba-accent-dark))] sm:text-5xl">{venue.title}</h3>
              <div className="relative mb-6 aspect-[4/3] overflow-hidden bg-[rgb(var(--ba-paper))]"><Image src={venue.image.src} alt={venue.image.alt} fill sizes="(min-width:1088px) 432px, (min-width:1024px) calc((100vw - 224px) / 2), (min-width:768px) calc((100vw - 216px) / 2), (min-width:640px) calc(100vw - 128px), calc(100vw - 88px)" className="object-contain" /></div>
              <h4 className="font-instrumentSerif text-3xl leading-tight lg:text-4xl">{venue.name}</h4>
              <p className="mx-auto mt-3 max-w-xs text-base leading-7 text-[rgb(var(--ba-muted))]">{venue.location}</p>
              <p className="mt-4 min-h-11 py-3 text-sm leading-7"><Clock3 size={15} aria-hidden="true" className="mr-2 inline-block" />{venue.time}</p>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.query)}`} target="_blank" rel="noreferrer" aria-label={`Find ${venue.name} on map (opens a new tab)`} className="mx-auto mt-auto inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[rgb(var(--ba-line))] px-6 py-3 text-sm text-[rgb(var(--ba-accent-dark))] transition hover:bg-[rgb(var(--ba-olive-deep))]/10"><MapPin size={15} aria-hidden="true" />View on map</a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
