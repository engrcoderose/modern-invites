"use client";

import { useEffect, useLayoutEffect, useRef, useState, type PropsWithChildren } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useInvitationMotion } from "./motion/InvitationMotion";

interface RevealProps extends PropsWithChildren {
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  fade?: boolean;
}

export default function Reveal({ children, className = "", delay = 0, y = 24, x = 0, scale = 1, fade = true }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reducedMotion = useReducedMotion();
  const { active } = useInvitationMotion();
  const revealed = useRef(false);
  const [prepared, setPrepared] = useState(false);
  const [entered, setEntered] = useState(false);

  useLayoutEffect(() => {
    if (!fade || !active || !ref.current) return;
    // Direct navigation must never hide content that is already on screen.
    const bounds = ref.current.getBoundingClientRect();
    if (bounds.top < window.innerHeight && bounds.bottom > 0) setEntered(true);
    setPrepared(true);
  }, [active, fade]);

  useEffect(() => { if (inView) setEntered(true); }, [inView]);

  useEffect(() => {
    if (fade || !active || !inView || reducedMotion || !ref.current || revealed.current) return;
    revealed.current = true;
    const animation = animate(ref.current, {
      x: [x, 0], y: [y, 0], scale: [scale, 1], filter: ["blur(2px)", "blur(0px)"],
    }, { duration: 0.85, delay: Math.min(delay, 0.24), ease: [0.22, 1, 0.36, 1] });
    return () => animation.stop();
  }, [active, inView, reducedMotion, delay, x, y, scale, fade]);

  // Preserve the video introduction's existing lift without adding a fade.
  if (!fade) return <div ref={ref} className={className}>{children}</div>;
  const visible = !prepared || entered || reducedMotion || !active;
  return <motion.div ref={ref} className={className} initial={false}
    data-reveal-state={visible ? "shown" : "waiting"} onFocusCapture={() => setEntered(true)}
    animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : x, y: visible ? 0 : y, scale: visible ? 1 : scale }}
    transition={{ duration: reducedMotion || !visible ? 0 : 1.05, delay: reducedMotion || !visible ? 0 : Math.min(delay, 0.3), ease: [0.22, 0.7, 0.2, 1] }}>
    {children}
  </motion.div>;
}
