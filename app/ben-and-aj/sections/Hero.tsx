"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { desktopHeroSlides, mobileHeroSlides } from "../data/hero-media";
import { wedding } from "../data/wedding";
import Monogram from "../components/Monogram";
import PhotoCrossfade from "../components/PhotoCrossfade";
import usePortraitViewport from "../hooks/usePortraitViewport";

export default function Hero({ active }: { active: boolean }) {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { amount: 0.15 });
  const portrait = usePortraitViewport();
  return (
    <section ref={section} id="top" aria-labelledby="couple-names" data-active={active} data-visible={active && inView} data-playing={active && inView}
      className="relative isolate flex min-h-[max(100svh,760px)] items-center justify-center overflow-hidden bg-[rgb(var(--ba-olive-deep))] px-6 text-center text-[rgb(var(--ba-ivory))] md:min-h-svh md:pb-40 md:pt-28">
      <div className="absolute inset-0 -z-20"><PhotoCrossfade key={portrait ? "portrait" : "landscape"} photos={portrait ? mobileHeroSlides : desktopHeroSlides} label="Ben and AJ wedding photographs" sizes="100vw" fullHeight mobileArtDirection dotsOnly /></div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[rgb(var(--ba-chocolate))]/55 via-[rgb(var(--ba-chocolate))]/40 to-[rgb(var(--ba-chocolate))]/75" />
      <div className="absolute inset-x-6 bottom-40 z-10 mx-auto max-w-5xl md:relative md:inset-x-auto md:bottom-auto md:w-full">
        <div className="hero-reveal [animation-delay:100ms]"><Monogram className="mx-auto h-24 w-16 md:h-40 md:w-28" sizes="(min-width:768px) 112px, 64px" light /></div>
        <p className="hero-reveal mt-3 text-[10px] uppercase tracking-[.4em] [animation-delay:350ms] md:mt-6 md:text-sm">The wedding of</p>
        <h1 id="couple-names" className="my-4 flex items-center justify-center gap-3 font-imperial text-[clamp(3.75rem,15vw,5rem)] leading-[1.05] md:my-8 md:gap-9 md:text-[clamp(5rem,10vw,8rem)]">
          <span className="hero-reveal hero-name [animation-delay:600ms]">Ben</span><span className="hero-reveal hero-ampersand text-[.5em] text-[rgb(var(--ba-sand))] [animation-delay:1300ms]">&amp;</span><span className="hero-reveal hero-name [animation-delay:1900ms]">AJ</span>
        </h1>
        <p className="hero-reveal text-sm uppercase tracking-[.12em] [animation-delay:2600ms] md:text-2xl"><time dateTime={wedding.dateISO}>{wedding.date}</time></p>
        <p className="hero-reveal mt-4 text-sm [animation-delay:2900ms] sm:text-base">{wedding.ceremonyTime} · Tagaytay, Philippines</p>
        <p className="hero-reveal mt-2 text-sm [animation-delay:2900ms]">Entrance at {wedding.entrance}</p>
      </div>
      <a href="#countdown" aria-label="Explore the invitation" className="absolute bottom-6 left-1/2 z-10 flex h-10 w-6 -translate-x-1/2 justify-center rounded-full border border-white/70 pt-2">
        <span className="hero-scroll-cue h-2 w-1 rounded-full bg-white" />
      </a>
    </section>
  );
}
