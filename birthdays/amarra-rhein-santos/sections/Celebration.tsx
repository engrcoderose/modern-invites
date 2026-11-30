"use client";

import ScrollReveal from "../../../components/landing/ScrollReveal";
import { MapPin } from "lucide-react";
import Image from "next/image";
import butterfly from "../assets/butterfly-3.png";
import Bow from "../components/Bow";
import SectionDecorations from "../components/SectionDecorations";
import { event } from "../data/event";
import styles from "../styles/invitation.module.css";

const [month, day, year] = event.date.replace(",", "").split(" ");

export default function Celebration() {
  return (
    <>
      <section id="celebration" aria-labelledby="celebration-title" className={`${styles.details} relative isolate px-5 py-16 sm:px-8 sm:py-24`}>
        <SectionDecorations variant="ribbon" />
        <ScrollReveal className="mx-auto max-w-4xl" duration={0.9} distance={22} amount={0.08}>
          <div className="mx-auto max-w-xl text-center">
            <h2 id="celebration-title" className={`${styles.serif} text-4xl leading-tight sm:text-6xl`}>A little celebration.<br /><em>A whole lot of love.</em></h2>
            <p className="mx-auto mt-5 max-w-md text-base leading-7">Come celebrate {event.givenName} with us.<br />An afternoon of lunch, laughter, and birthday wishes awaits.</p>
          </div>
          <div className={`${styles.celebrationPaper} relative mt-12 grid px-6 py-9 sm:px-10 sm:py-12 md:grid-cols-[.85fr_1.15fr] md:gap-12`}>
            <Image src={butterfly} alt="" sizes="64px" className="pointer-events-none absolute -right-2 -top-7 h-auto w-16 rotate-12 sm:right-3" />
            <div className="flex items-center justify-center gap-5 pb-8 text-center md:flex-col md:gap-1 md:pb-0">
              <span className={`${styles.calendarDay} shrink-0`} aria-hidden="true">{day}</span>
              <div>
                <p className={`${styles.serif} text-3xl sm:text-4xl`}>{month}</p>
                <p className="mt-1 text-lg">{year}</p>
                <p className="mt-2 text-sm font-semibold uppercase tracking-widest">{event.day}</p>
                <p className="sr-only">{event.date}</p>
              </div>
            </div>
            <div className={`${styles.celebrationVenue} pt-8 text-center md:pt-0`}>
              <h3 className={`${styles.serif} text-center text-4xl sm:text-5xl`}>{event.venue}</h3>
              <p className="mt-2 text-base leading-7">{event.address}</p>
              <a href={event.mapUrl} target="_blank" rel="noopener noreferrer" className={`${styles.button} mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 px-6 py-3 sm:w-auto`}><MapPin size={18} aria-hidden="true" /> Find the venue <span className="sr-only">on Google Maps (opens a new tab)</span></a>
            </div>
          </div>
        </ScrollReveal>
      </section>
      <section id="dress-code" className={`${styles.dressCode} relative isolate px-6 py-20 text-center sm:py-24`}>
        <SectionDecorations variant="wish" />
        <ScrollReveal className="mx-auto max-w-4xl" duration={0.85} direction="scale" amount={0.1}>
        <Bow className={`${styles.bow} mx-auto mb-5 w-20`} />
        <h2 className={`${styles.serif} text-5xl sm:text-6xl`}>Come as you are</h2>
        <p className="mt-5 text-lg font-semibold">Casual attire</p>
        <p className="mx-auto mt-3 max-w-md leading-7">Wear something comfortable and ready for birthday fun. Any color is welcome!</p>
        <p className={`${styles.script} mt-16 text-5xl leading-snug sm:text-6xl`}>Can’t wait to celebrate with you!</p>
        </ScrollReveal>
      </section>
    </>
  );
}
