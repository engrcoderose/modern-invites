"use client";

import { motion, useReducedMotion } from "framer-motion";
import { createContext, useContext, type ReactNode } from "react";

export const InvitationMotion = createContext(true);
const elements = { div: motion.div, li: motion.li, article: motion.article, footer: motion.footer, h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p };
type RevealProps = { children: ReactNode; className?: string; id?: string; as?: keyof typeof elements; delay?: number; variant?: "section" | "text" | "photo" | "stamp" };

export default function Reveal({ children, className = "", id, as = "div", delay = 0, variant = "section" }: RevealProps) {
  const reduced = useReducedMotion();
  const enabled = useContext(InvitationMotion);
  const Element = elements[as];
  const entrance = variant === "stamp"
    ? { scale: [1.08, 1], opacity: [0.55, 1] }
    : variant === "photo"
      ? { y: [20, 0], scale: [0.98, 1], opacity: [0.8, 1] }
      : { y: [variant === "text" ? 8 : 16, 0], opacity: [0.8, 1] };
  return <Element id={id} className={className} initial={false} whileInView={enabled && !reduced ? entrance : undefined} viewport={{ once: true, amount: 0.12 }} transition={{ duration: variant === "stamp" ? 0.5 : 0.7, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}>{children}</Element>;
}
