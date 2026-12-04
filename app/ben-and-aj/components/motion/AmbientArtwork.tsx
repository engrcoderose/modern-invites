"use client";

import { useRef, type PropsWithChildren } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { usePageVisibility } from "../../hooks/usePageVisibility";
import { useInvitationMotion } from "./InvitationMotion";
import styles from "../../styles/scroll-effects.module.css";
import ArtworkScroll from "./ArtworkScroll";

/** Section-local movement for decorative artwork only. */
export default function AmbientArtwork({ children, className = "", reverse = false }: PropsWithChildren<{ className?: string; reverse?: boolean }>) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "40px" });
  const pageVisible = usePageVisibility();
  const reducedMotion = useReducedMotion();
  const { active } = useInvitationMotion();

  return <div ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`}
    data-ambient-running={active && inView && pageVisible && !reducedMotion}>
    <ArtworkScroll reverse={reverse}><div className={styles.artwork}>
      {children}
      <span className={styles.sparkle} />
      <span className={`${styles.sparkle} ${styles.sparkleLater}`} />
    </div></ArtworkScroll>
  </div>;
}
