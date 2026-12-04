"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { useInView } from "motion/react";
import { usePageVisibility } from "../hooks/usePageVisibility";
import { wedding } from "../data/invitation";
import Reveal from "../components/Reveal";
import AmbientArtwork from "../components/motion/AmbientArtwork";
import embossedPaper from "../assets/artwork/embossed-floral-paper-v1.webp";
import plaque from "../assets/artwork/countdown-gold-plaque-v1.webp";
import lace from "../assets/artwork/countdown-brown-lace-v1.webp";
import lilies from "../assets/artwork/countdown-burgundy-lilies-v1.webp";

export default function Countdown() {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { amount: 0.1 });
  const pageVisible = usePageVisibility();
  const [remaining, setRemaining] = useState(0);
  useEffect(() => {
    if (!inView || !pageVisible) return;
    const target = new Date(wedding.countdownDate).getTime();
    const update = () => setRemaining(Math.max(0, target - Date.now()));
    update();
    if (Date.now() >= target) return;
    const timer = setInterval(() => {
      update();
      if (Date.now() >= target) clearInterval(timer);
    }, 1000);
    return () => clearInterval(timer);
  }, [inView, pageVisible]);
  const units = [
    [Math.floor(remaining / 86400000), "Days"],
    [Math.floor(remaining / 3600000) % 24, "Hours"],
    [Math.floor(remaining / 60000) % 60, "Minutes"],
    [Math.floor(remaining / 1000) % 60, "Seconds"],
  ] as const;
  return (
    <section
      ref={section}
      id="countdown"
      aria-labelledby="countdown-title" className="relative isolate overflow-hidden bg-[#ece7df] px-6 pb-8 pt-12 text-center text-[rgb(var(--ba-ink))] sm:px-10 sm:pb-12 sm:pt-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Image src={embossedPaper} alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div aria-hidden="true" className="ba-countdown-lace pointer-events-none absolute inset-x-0 top-0 h-6 sm:h-10"
        style={{ "--ba-countdown-lace": `url(${lace.src})` } as CSSProperties} />
      {["-left-1", "-right-1 -scale-x-100"].map((position, index) => <AmbientArtwork key={position} reverse={index === 1} className={`absolute -bottom-3 z-20 w-[18%] max-w-[190px] select-none ${position}`}>
        <Image src={lilies} alt="" sizes="(min-width:1056px) 190px,18vw" className="h-auto w-full" />
      </AmbientArtwork>)}
      <Reveal y={18} className="ba-countdown-plaque relative z-10 mx-auto aspect-[637/436] w-full max-w-[760px]">
        <Image src={plaque} alt="" fill sizes="(min-width:840px) 760px,(min-width:640px) calc(100vw - 80px),calc(100vw - 48px)" className="pointer-events-none object-contain" />
        <div className="absolute inset-x-[15%] top-[28%]">
          <h2 id="countdown-title" className="ba-countdown-heading font-meaCulpa font-normal leading-tight">Counting down to forever</h2>
          <div role="timer" aria-label="Time until Ben and AJ’s wedding" className="mt-2 flex items-start justify-center gap-[3%] sm:mt-4">
            {units.map(([value, label], index) => <div key={label} className="relative min-w-0 flex-1">
              {index > 0 && <span aria-hidden="true" className="ba-countdown-number absolute -left-[.17em] top-0 font-serif leading-none">:</span>}
              <span className="ba-countdown-number block font-serif leading-none tabular-nums">{String(value).padStart(2, "0")}</span>
              <span className="ba-countdown-label mt-1 block leading-tight sm:mt-2">{label}</span>
            </div>)}
          </div>
        </div>
      </Reveal>
      <a href="/ben-and-aj/calendar" download="ben-and-aj-wedding.ics" className="relative z-30 mt-2 inline-flex min-h-11 items-center border-b border-current px-4 py-2 text-sm sm:mt-4">Save the date</a>
    </section>
  );
}
