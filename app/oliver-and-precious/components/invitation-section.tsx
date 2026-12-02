"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { animate, useReducedMotion } from "framer-motion";
import { useScrollReveals } from "./use-scroll-reveals";

export default function InvitationSection({
  id, label, className, children, revealReady,
}: {
  id: string;
  label: string;
  className: string;
  children: ReactNode;
  revealReady: boolean;
}) {
  const section = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  useScrollReveals(section, revealReady, reducedMotion);

  useLayoutEffect(() => {
    // Keep the logo stationary for the opening artwork handoff, then reveal copy.
    if (id !== "home") return;
    const targets = Array.from(section.current?.querySelectorAll<HTMLElement>("h1, p") ?? []);
    if (!revealReady) {
      targets.forEach((target) => { target.style.opacity = "0"; });
      return;
    }
    const animations = targets.map((target, index) => animate(reducedMotion ? 1 : 0, 1, {
      duration: reducedMotion ? 0 : 0.5,
      delay: reducedMotion ? 0 : index * 0.08,
      onUpdate: (opacity) => { target.style.opacity = String(opacity); },
      onComplete: () => { target.style.opacity = "1"; },
    }));
    return () => animations.forEach((animation) => animation.stop());
  }, [id, revealReady, reducedMotion]);

  return (
    <section ref={section} id={id} tabIndex={-1} aria-label={label} className={className}>
      {children}
    </section>
  );
}
