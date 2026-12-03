"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { RouteLine, TravelMark } from "./TravelMark";
import styles from "../styles/wedding.module.css";

export default function OpeningCover({ onComplete, onReveal, onOpen }: { onComplete: () => void; onReveal: () => void; onOpen: () => void }) {
  const [opening, setOpening] = useState(false);
  const started = useRef(false);
  const reduced = useReducedMotion();
  const turn = useAnimationControls();
  const book = useAnimationControls();
  const stage = useAnimationControls();
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; turn.stop(); book.stop(); stage.stop(); };
  }, [turn, book, stage]);
  async function open() {
    if (started.current) return;
    started.current = true;
    onOpen();
    if (reduced) { onReveal(); onComplete(); return; }
    setOpening(true);
    const transition = { duration: 1.25, ease: [0.45, 0, 0.15, 1] as const };
    await Promise.all([
      turn.start({ rotateY: -155, transition }),
      book.start({ x: "24%", scale: 0.9, transition }),
    ]);
    if (!mounted.current) return;
    onReveal();
    await stage.start({ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } });
    if (mounted.current) onComplete();
  }

  return <motion.div animate={stage} initial={false} className={`${styles.coverStage} fixed inset-0 z-50 flex min-h-dvh items-center justify-center overflow-y-auto px-5 py-8`}>
    <motion.div animate={book} initial={false} className={`${styles.passportBook} relative w-full max-w-[360px]`}>
      <div className={`${styles.insidePage} absolute inset-0 flex flex-col items-center justify-center gap-7 px-8 text-center`} aria-hidden="true">
        <TravelMark className="size-20" />
        <p className={styles.coverNames}>Bernie<br />& Glenna</p>
        <p className={styles.coverDate}>10 January 2027</p>
        <p className="text-sm">A passport to forever</p>
      </div>
      <motion.div animate={turn} initial={false} className={styles.turningCover}>
      <div className={`${styles.passport} relative px-8 py-10 text-center sm:px-10 sm:py-12`}>
      <p className={`${styles.coverLabel} mb-9`}>Wedding passport</p>
      <TravelMark className="mx-auto mb-8 size-24" />
      <h1 className={`${styles.coverNames} mb-2`}>Bernie <span className="block">& Glenna</span></h1>
      <p className={`${styles.coverDate} mb-9`}>10 January 2027</p>
      <RouteLine />
      <button type="button" className={`${styles.silverButton} mt-9 min-h-12 w-full px-4 py-3`} onClick={() => { void open(); }} disabled={opening}>{opening ? "Opening your invitation…" : "Open invitation"}</button>
      <p className="mt-5 text-sm">A passport to forever</p>
      </div>
      <div className={`${styles.coverBack} absolute inset-0`} aria-hidden="true" />
      </motion.div>
    </motion.div>
  </motion.div>;
}
