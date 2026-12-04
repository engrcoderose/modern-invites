import Image from "next/image";
import { Plane } from "lucide-react";
import Reveal from "../components/Reveal";
import ticket from "../assets/dress-code/ticket.webp";
import worldMap from "../assets/dress-code/world-map.webp";
import styles from "../styles/dress-code.module.css";

function FlightDivider({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className={`${styles.flightDivider} pointer-events-none relative mx-auto h-7 w-56 max-w-full ${reverse ? "rotate-180" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 280 28" fill="none" className="h-full w-full"><path d="M18 14C44-3 60 31 87 14S130-3 157 14S200 31 227 14S260-1 276 14" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" strokeLinecap="round" /></svg>
      <Plane size={19} strokeWidth={0.8} fill="currentColor" className="absolute left-0 top-1 -rotate-[135deg]" />
    </div>
  );
}

export default function GuestGuide() {
  return (
    <section id="guest-guide" className={`${styles.section} relative isolate flex min-h-svh items-center justify-center overflow-hidden px-6 py-12 md:px-12 md:py-16`} aria-labelledby="guide-heading">
      <Image src={worldMap} alt="" fill sizes="(min-width: 1400px) 1400px, 100vw" className={`${styles.mapPattern} pointer-events-none -z-10 object-cover`} />
      <Reveal className="mx-auto w-full max-w-4xl text-center">
        <Reveal variant="stamp" className="relative mx-auto w-full max-w-[240px]">
          <Image src={ticket} alt="" className="h-auto w-full" sizes="240px" />
          <h2 id="guide-heading" className={`${styles.ticketTitle} absolute left-[13%] top-[22%] w-[62%] text-center`}><span className={`${styles.titleLead} block`}>The</span><span className={`${styles.titleScript} block`}>Dress code</span></h2>
        </Reveal>
        <Reveal delay={0.1} className="mb-5 mt-5 sm:mb-6 sm:mt-6"><FlightDivider /></Reveal>
        <Reveal as="p" variant="text" delay={0.15} className={`${styles.attire} mb-6 sm:mb-8`}>Semi-formal</Reveal>
        <Reveal as="p" variant="text" delay={0.2} className={`${styles.description} mx-auto max-w-2xl`}>Dress for a day of love and celebration. Our wedding colours are sage green, metallic silver, forest green, and warm beige.</Reveal>
        <div className="mx-auto mt-8 grid max-w-md grid-cols-2 justify-items-center gap-x-8 gap-y-6 sm:mt-10 sm:max-w-none sm:grid-cols-4 sm:gap-10">
          {[{ name: "Sage green", className: styles.sageSwatch }, { name: "Metallic silver", className: styles.silverSwatch }, { name: "Forest green", className: styles.forestSwatch }, { name: "Warm beige", className: styles.beigeSwatch }].map((color, index) => (
            <Reveal variant="stamp" delay={0.25 + index * 0.08} key={color.name}><span aria-hidden="true" className={`${color.className} mx-auto mb-2 block size-16 rounded-full sm:size-20`} /><span className="text-sm">{color.name}</span></Reveal>
          ))}
        </div>
        <Reveal delay={0.3} className="mt-8 sm:mt-10"><FlightDivider reverse /></Reveal>
      </Reveal>
    </section>
  );
}
