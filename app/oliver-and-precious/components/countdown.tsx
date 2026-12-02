"use client";

import { useEffect, useState } from "react";
import { wedding } from "../data";

export function Countdown() {
  const [remaining, setRemaining] = useState<number | null>(null);
  useEffect(() => {
    if (!wedding.ceremonyISO) return;
    const target = new Date(wedding.ceremonyISO).getTime();
    if (!Number.isFinite(target)) return;
    const update = () => setRemaining(Math.max(0, target - Date.now()));
    update();
    if (Date.now() >= target) return;
    const interval = window.setInterval(() => {
      update();
      if (Date.now() >= target) window.clearInterval(interval);
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);
  const seconds = Math.floor((remaining ?? 0) / 1000);
  const units = [
    [Math.floor(seconds / 86400), "Days"],
    [Math.floor(seconds / 3600) % 24, "Hours"],
    [Math.floor(seconds / 60) % 60, "Minutes"],
    [seconds % 60, "Seconds"],
  ] as const;
  return (
    <div
      className="op-countdown grid w-full grid-cols-4 gap-1"
      role="timer"
      aria-label={remaining === 0
        ? `Countdown complete for ${wedding.date}`
        : wedding.ceremonyISO
          ? `Countdown to ${wedding.date} at ${wedding.ceremonyTime}`
          : "Wedding date to be announced"}
      aria-live="off"
    >
      {units.map(([value, label], index) => (
        <div key={label} className="op-countdown-unit relative min-w-0 text-center">
          <span className="op-countdown-number block leading-none tabular-nums">
            {remaining === null ? "—" : String(value).padStart(2, "0")}
          </span>
          {index < units.length - 1 && <span className="op-countdown-colon absolute -right-1 top-0 leading-none" aria-hidden="true">:</span>}
          <span className="op-countdown-label mt-1 block">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

