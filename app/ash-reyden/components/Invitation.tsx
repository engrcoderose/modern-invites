"use client";

import { useEffect, useRef, useState } from "react";
import ScrollReveal from "./ScrollReveal";
import { Bunting, Clouds, Teddy } from "./Artwork";
import { event } from "../data/event";
import Hero from "../sections/Hero";
import Celebration from "../sections/Celebration";
import Countdown from "../sections/Countdown";
import Closing from "../sections/Closing";
import LittleBlessing from "../sections/LittleBlessing";
import PhotoGallery from "../sections/PhotoGallery";
import styles from "../styles/invitation.module.css";

export default function Invitation() {
  const [phase, setPhase] = useState<"closed" | "opening" | "open">("closed");
  const started = useRef(false);
  const destination = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (phase === "open") destination.current?.focus({ preventScroll: true });
  }, [phase]);

  useEffect(() => {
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
        <div className={`${styles.cover} ${phase === "opening" ? styles.opening : ""} fixed inset-0 z-50 flex flex-col items-center justify-start overflow-y-auto px-6 py-12 text-center`}
          onAnimationEnd={e => { if (e.target === e.currentTarget && phase === "opening") setPhase("open"); }}>
          <Bunting /><Clouds />
          <div className={`${styles.coverContent} relative my-auto flex w-full max-w-lg shrink-0 flex-col items-center px-4 pb-7 pt-10 sm:px-10`}>
            <p className={`${styles.serif} mb-4 text-4xl text-[#346eaa] sm:text-5xl`}>You are invited</p>
            <p className={`${styles.serif} mb-6 text-xl italic`}>A little blessing.<br />A beautiful beginning.</p>
            <div className={styles.coverTeddy}><Teddy /></div>
            <h1 className={`${styles.name} mb-4 mt-2 whitespace-nowrap text-[clamp(2.8rem,15vw,5.6rem)] leading-[1.3]`}>{event.name}</h1>
            <p className="text-sm tracking-[0.08em]">Christening · {event.date}</p>
            <button className={`${styles.button} mt-9 min-h-12 px-7 py-3 disabled:cursor-wait`} type="button" onClick={open} disabled={phase !== "closed"}>Open invitation</button>
          </div>
        </div>
      )}
      <div inert={phase !== "open"} aria-hidden={phase !== "open"} style={{ visibility: phase === "open" ? "visible" : "hidden", height: phase === "open" ? undefined : "100svh", overflow: phase === "open" ? undefined : "hidden" }}>
        <a href="#details" className={styles.skipLink}>Skip to celebration details</a>
        <header className="flex items-center justify-between gap-3 border-b border-[#c7d9e8] bg-white px-5 py-3 sm:px-12">
          <a ref={destination} className={`${styles.script} text-2xl sm:text-3xl`} href="#home" aria-label="Ash Reyden, back to the beginning">A.R.</a>
          <nav aria-label="Invitation navigation" className="flex gap-4 text-sm sm:gap-8">
            <a href="#details" className="py-3">The celebration</a><a href="#godparents" className="py-3">Godparents</a>
          </nav>
        </header>
        <main>
          <Hero opened={phase === "open"} />
          <ScrollReveal amount={0.08}><Countdown /></ScrollReveal>
          <ScrollReveal amount={0.08}><LittleBlessing /></ScrollReveal>
          <Celebration />
          <PhotoGallery />
          <ScrollReveal direction="fade" amount={0.08}><Closing /></ScrollReveal>
        </main>
        <footer className="border-t border-[#c7d9e8] px-6 py-7 text-center text-sm leading-7">
          <p>{event.name} · {event.date}<br />With love & gratitude</p>
          <p className="mt-3 text-[#346eaa]">Made by Modern Invites</p>
        </footer>
      </div>
    </div>
  );
}
