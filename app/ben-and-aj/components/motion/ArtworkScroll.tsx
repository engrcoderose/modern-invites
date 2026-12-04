"use client";

import { useRef, type PropsWithChildren } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useInvitationMotion } from "./InvitationMotion";

/** Move decorative layers only; keep the positioning frame and reading content still. */
export default function ArtworkScroll({ children, className = "", reverse = false }: PropsWithChildren<{
  className?: string;
  reverse?: boolean;
}>) {
  const frame = useRef<HTMLDivElement>(null);
  const { active, parallax } = useInvitationMotion();
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const direction = reverse ? -1 : 1;
  const distance = (parallax ? 36 : 22) * direction;
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  const x = useTransform(scrollYProgress, [0, 1], [-6 * direction, 6 * direction]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-2 * direction, 2 * direction]);
  const enabled = active && !reducedMotion;

  return <div ref={frame} aria-hidden="true" className={`pointer-events-none ${className}`}>
    <motion.div data-artwork-scroll={enabled ? "active" : "still"} className="relative"
      style={enabled ? { x, y, rotate } : { x: 0, y: 0, rotate: 0 }}>
      {children}
    </motion.div>
  </div>;
}
