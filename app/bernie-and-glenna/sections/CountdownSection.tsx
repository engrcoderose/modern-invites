import Image from "next/image";
import { Plane } from "lucide-react";
import ticket from "../assets/countdown/countdown.webp";
import stamps from "../assets/countdown/bg-countdown.webp";
import map from "../assets/countdown/map.webp";
import barcode from "../assets/countdown/barcode.webp";
import postmark from "../assets/countdown/postmark.webp";
import Countdown from "../components/Countdown";
import Reveal from "../components/Reveal";
import { downloadCalendar } from "../utils/calendar";
import styles from "../styles/countdown.module.css";

export default function CountdownSection() {
  return (
    <section id="countdown" className={`${styles.section} relative isolate overflow-hidden px-4 py-12 sm:px-8 sm:py-16`} aria-labelledby="countdown-heading">
      <div className={`${styles.stampBackground} pointer-events-none absolute inset-0 -z-10`} style={{ backgroundImage: `url(${stamps.src})` }} aria-hidden="true" />
      <Reveal className="mx-auto max-w-[900px]">
        <Reveal variant="text" className="mb-6 text-center sm:mb-8">
          <Plane className={`${styles.headingPlane} mx-auto mb-3 rotate-[135deg]`} size={42} fill="currentColor" strokeWidth={0.8} aria-hidden="true" />
          <h2 id="countdown-heading" className={styles.heading}>
            <button type="button" className="min-h-12 px-4" onClick={downloadCalendar} aria-label="Save the wedding date to your calendar">Save the Date</button>
          </h2>
        </Reveal>
        <Reveal variant="photo" delay={0.12} className={`${styles.ticket} relative w-full`}>
          <Image src={ticket} alt="" fill sizes="(min-width: 964px) 900px, (min-width: 864px) calc(100vw - 64px), 1px" className={`${styles.desktopArtwork} pointer-events-none object-contain`} />
          <div className={`${styles.content} flex flex-col items-center justify-center text-center`}>
            <Image src={map} alt="" fill sizes="(max-width: 863px) calc(100vw - 32px), 1px" className={`${styles.mobileMap} pointer-events-none object-contain`} />
            <div className="relative flex w-full flex-col items-center">
            <div className={`${styles.destinations} mb-3 flex items-center justify-center gap-2 sm:gap-4`} aria-label="Australia to the Philippines">
              <span>Australia</span><Plane className="shrink-0" size={28} fill="currentColor" strokeWidth={0.7} aria-hidden="true" /><span>Philippines</span>
            </div>
            <div className="mb-4 w-full max-w-[460px]"><Countdown /></div>
            <Reveal as="h3" variant="text" delay={0.2} className={`${styles.messageTitle} mb-2`}>A passport to forever</Reveal>
            <Reveal as="p" variant="text" delay={0.28} className={styles.message}>From <strong>Australia to the Philippines</strong>, our next destination is a lifetime together. We would love for you to be part of this special day.</Reveal>
            </div>
          </div>
          <div className={`${styles.mobileStub} relative items-center justify-center gap-8 px-5 py-3`} aria-hidden="true">
            <div className="relative h-11 w-40 overflow-hidden"><Image src={barcode} alt="" className="absolute left-1/2 top-1/2 h-auto w-11 -translate-x-1/2 -translate-y-1/2 -rotate-90" sizes="44px" /></div>
            <Image src={postmark} alt="" className="h-auto w-11" sizes="44px" />
          </div>
        </Reveal>
      </Reveal>
    </section>
  );
}
