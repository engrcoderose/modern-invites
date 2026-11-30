"use client";

import { useEffect, useRef, useState } from "react";
import { Heart } from "lucide-react";
import Bow from "./Bow";
import Celebration from "../sections/Celebration";
import Hero from "../sections/Hero";
import PhotoGallery from "../sections/PhotoGallery";
import Countdown from "../sections/Countdown";
import Program from "../sections/Program";
import TwoCelebrations from "../sections/TwoCelebrations";
import { event } from "../data/event";
import styles from "../styles/invitation.module.css";

export default function Invitation() {
  const [phase, setPhase] = useState<"closed" | "opening" | "open">("closed");
  const started = useRef(false);
  const destination = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (phase === "open") destination.current?.focus({ preventScroll: true });
    if (phase !== "opening") return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finish = () => { if (preference.matches) setPhase("open"); };
    preference.addEventListener("change", finish);
    return () => preference.removeEventListener("change", finish);
  }, [phase]);

  function open() {
    if (started.current) return;
    started.current = true;
    window.scrollTo({ top: 0, behavior: "instant" });
    setPhase(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "open" : "opening");
  }

  return (
    <div className={`${styles.invitation} min-h-svh`}>
      {phase !== "open" && (
        <div className={`${styles.cover} ${phase === "opening" ? styles.opening : ""} fixed inset-0 z-50 flex flex-col items-center justify-start overflow-y-auto px-5 py-10 text-center`}
          onAnimationEnd={e => { if (e.target === e.currentTarget && phase === "opening") setPhase("open"); }}>
          <div className={`${styles.coverFrame} relative my-auto flex w-full max-w-xl shrink-0 flex-col items-center px-6 py-10 sm:px-12 sm:py-14`}>
            <Bow className={`${styles.bow} mb-5 w-28 sm:w-36`} />
            <p className={`${styles.serif} text-2xl italic sm:text-3xl`}>Something sweet is turning five.</p>
            <h1 className={`${styles.script} ${styles.coverName} my-5`}>{event.givenName}</h1>
            <p className="text-sm uppercase tracking-[0.2em]">A birthday invitation just for you</p>
            <button type="button" className={`${styles.button} mt-9 inline-flex min-h-12 items-center gap-3 px-7 py-3`} onClick={open} disabled={phase !== "closed"}>
              <Heart size={17} aria-hidden="true" /> {phase === "opening" ? "Opening…" : "Open invitation"}
            </button>
            <p className="mt-7 text-sm">{event.date}</p>
          </div>
        </div>
      )}
      <div inert={phase !== "open"} aria-hidden={phase !== "open"} style={{ visibility: phase === "open" ? "visible" : "hidden", height: phase === "open" ? undefined : "100svh", overflow: phase === "open" ? undefined : "hidden" }}>
        <a className={styles.skip} href="#celebration">Skip to party details</a>
        <header className="flex h-20 items-center justify-between gap-3 px-4 sm:px-12">
          <a ref={destination} href="#home" className={`${styles.script} text-2xl sm:text-3xl`} aria-label="Amarra’s invitation, back to top">Amarra</a>
          <nav className="flex items-center gap-3 whitespace-nowrap text-sm sm:gap-8" aria-label="Invitation navigation">
            <a className="py-3" href="#celebration">Party</a>
            <a className="py-3" href="#program">Program</a>
            <a className="py-3" href="#dress-code">Dress code</a>
          </nav>
        </header>
        <main>
          <Hero opened={phase === "open"} />
          <TwoCelebrations />
          <Countdown active={phase === "open"} />
          <Program />
          <Celebration />
          <PhotoGallery />
        </main>
        <footer className={`${styles.footer} px-6 py-10 text-center text-sm leading-7`}>
          <Heart className="mx-auto mb-4" size={20} aria-hidden="true" />
          <p>With love, {event.givenName} & family</p>
          <p className="mt-2 text-xs">Made by Modern Invites</p>
        </footer>
      </div>
    </div>
  );
}
