"use client";

import { useEffect, useState } from "react";
import { event } from "../data/event";
import styles from "../styles/invitation.module.css";

export default function Countdown() {
  const [remaining, setRemaining] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setRemaining(Math.max(0, new Date(event.startsAt).getTime() - Date.now()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);
  const units = remaining === null ? null : [Math.floor(remaining / 86400000), Math.floor(remaining / 3600000) % 24, Math.floor(remaining / 60000) % 60, Math.floor(remaining / 1000) % 60];
  return (
    <section aria-label="Christening countdown" className="border-y border-[#d9e5ee] bg-[#f6faff] px-5 py-10 text-center">
      <h2 className={`${styles.serif} mb-5 text-2xl italic`}>{remaining === 0 ? "Celebrating a beautiful beginning" : "Counting down to this little blessing"}</h2>
      <div className="flex justify-center gap-5 sm:gap-10" role="timer" aria-label="Time until the christening">
        {["Days", "Hours", "Minutes", "Seconds"].map((label, i) => <div key={label} className="min-w-12"><span className={`${styles.serif} block text-4xl tabular-nums sm:text-5xl`}>{units ? String(units[i]).padStart(2, "0") : "—"}</span><span className="text-sm">{label}</span></div>)}
      </div>
    </section>
  );
}
