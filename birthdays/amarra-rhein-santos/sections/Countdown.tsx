"use client";

import { useEffect, useState } from "react";
import ScrollReveal from "../../../components/landing/ScrollReveal";
import SectionDecorations from "../components/SectionDecorations";
import { event } from "../data/event";
import styles from "../styles/invitation.module.css";

const startsAt = Date.parse(event.startsAt);
const labels = ["Days", "Hours", "Minutes", "Seconds"];

export default function Countdown({ active }: { active: boolean }) {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    if (!active) return;
    const update = () => setRemaining(Math.max(0, startsAt - Date.now()));
    update();
    if (Date.now() >= startsAt) return;
    const timer = window.setInterval(() => {
      update();
      if (Date.now() >= startsAt) window.clearInterval(timer);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [active]);

  const units = remaining === null ? null : [
    Math.floor(remaining / 86400000),
    Math.floor(remaining / 3600000) % 24,
    Math.floor(remaining / 60000) % 60,
    Math.floor(remaining / 1000) % 60,
  ];

  return (
    <section aria-labelledby="countdown-title" className={`${styles.countdown} relative isolate px-5 py-16 text-center sm:py-20`}>
      <SectionDecorations variant="wish" />
      <ScrollReveal duration={0.8} direction="fade" amount={0.12}>
      <h2 id="countdown-title" className={`${styles.serif} text-4xl italic sm:text-5xl`}>
        {remaining === 0 ? "The birthday fun has begun!" : "A little closer to five"}
      </h2>
      <p className="mx-auto mt-4 max-w-md text-base leading-7">Counting down to {event.givenName}’s special day.</p>
      <div role="timer" aria-label="Time until lunch begins on December 6, 2026 at 1 PM" aria-live="off" className="mx-auto mt-8 grid max-w-xl grid-cols-4 gap-2 sm:mt-10 sm:gap-6">
        {labels.map((label, index) => (
          <div key={label} className="min-w-0 text-center">
            <p className={`${styles.countdownNumber} text-4xl tabular-nums sm:text-6xl`}>{units ? String(units[index]).padStart(2, "0") : "—"}</p>
            <p className="mt-2 text-sm">{label}</p>
          </div>
        ))}
      </div>
      <p className="mt-7 text-sm leading-6">{event.date} · 1:00 PM</p>
      </ScrollReveal>
    </section>
  );
}
