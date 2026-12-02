"use client";

import { useEffect, useState } from "react";
import { wedding } from "../data/wedding";
import styles from "../styles/countdown.module.css";

function remaining() {
  const seconds = Math.max(0, Math.floor((Date.parse(wedding.datetime) - Date.now()) / 1000));
  return [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
}

export default function Countdown() {
  const [values, setValues] = useState<number[] | null>(null);
  useEffect(() => { setValues(remaining()); const timer = setInterval(() => setValues(remaining()), 1000); return () => clearInterval(timer); }, []);
  return <div className={`${styles.numbers} grid grid-cols-4 gap-2 text-center`} role="timer" aria-label="Time until the wedding">{["Days", "Hours", "Minutes", "Seconds"].map((label, i) => <div key={label} className={styles.unit}><span className={`${styles.number} block`}>{values ? String(values[i]).padStart(2, "0") : "—"}</span><span className={`${styles.unitLabel} mt-1 block`}>{label}</span></div>)}</div>;
}
