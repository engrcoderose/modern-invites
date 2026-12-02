"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { RouteLine, TravelMark } from "./TravelMark";
import styles from "../styles/wedding.module.css";

export default function OpeningCover({ onComplete }: { onComplete: () => void }) {
  const [opening, setOpening] = useState(false);
  const started = useRef(false);
  const reduced = useReducedMotion();
  function open() {
    if (started.current) return;
    started.current = true;
    if (reduced) onComplete();
    else setOpening(true);
  }

  return <div className={`${styles.coverStage} fixed inset-0 z-50 flex min-h-dvh items-center justify-center overflow-y-auto px-5 py-8`}>
    <motion.div className={`${styles.passport} relative w-full max-w-[360px] px-8 py-10 text-center sm:px-10 sm:py-12`} initial={false}
      animate={opening ? { rotateY: -100, opacity: 0, scale: 0.94 } : { rotateY: 0, opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} onAnimationComplete={() => { if (opening) onComplete(); }}>
      <p className={`${styles.coverLabel} mb-9`}>Wedding passport</p>
      <TravelMark className="mx-auto mb-8 size-24" />
      <h1 className={`${styles.coverNames} mb-2`}>Bernie <span className="block">& Glenna</span></h1>
      <p className={`${styles.coverDate} mb-9`}>10 January 2027</p>
      <RouteLine />
      <button type="button" className={`${styles.silverButton} mt-9 min-h-12 w-full px-4 py-3`} onClick={open} aria-disabled={opening}>{opening ? "Opening your invitation…" : "Open invitation"}</button>
      <p className="mt-5 text-sm">A passport to forever</p>
    </motion.div>
  </div>;
}
