"use client";

import { useRef, type PropsWithChildren } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useInvitationMotion } from "./InvitationMotion";
import { usePageVisibility } from "../../hooks/usePageVisibility";
import styles from "../../styles/scroll-effects.module.css";

/** Desktop scroll drift and a slow zoom retain each photo's focal point. */
export default function PhotoMotion({ children, className = "" }: PropsWithChildren<{ className?: string }>) {
  const ref = useRef<HTMLDivElement>(null);
  const { active, parallax } = useInvitationMotion();
  const inView = useInView(ref, { amount: 0.05 });
  const pageVisible = usePageVisibility();
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div className="relative h-full" style={parallax ? { y, scale: 1.045 } : { y: 0, scale: 1 }}>
        <div className="relative h-full" data-photo-running={active && inView && pageVisible && !reducedMotion}>
          <div className={`${styles.photoZoom} relative h-full`}>{children}</div>
        </div>
      </motion.div>
    </div>
  );
}
