"use client";

import { useEffect, useState } from "react";
import { wedding } from "../data/wedding";

function remaining() {
  const seconds = Math.max(0, Math.floor((new Date(wedding.date).getTime() - Date.now()) / 1000));
  return [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
}

export default function Countdown() {
  const [values, setValues] = useState<number[] | null>(null);
  useEffect(() => { setValues(remaining()); const timer = setInterval(() => setValues(remaining()), 1000); return () => clearInterval(timer); }, []);
  return <div className="jz-countdown mt-7 flex flex-wrap justify-center gap-x-3 gap-y-2 text-sm" aria-label={values ? `${values[0]} days until our wedding` : "Countdown to January 18, 2027"}>{["days", "hours", "minutes", "seconds"].map((label,index) => <span key={label}><span className="tabular-nums">{values ? String(values[index]).padStart(2,"0") : "—"}</span> {label}</span>)}</div>;
}
