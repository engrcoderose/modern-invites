"use client";

import { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { wedding } from "../data";
import { useScrollReveals } from "./use-scroll-reveals";

export function InvitationFooter({ onBackToTop, revealReady }: { onBackToTop: () => void; revealReady: boolean }) {
  const footer = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  useScrollReveals(footer, revealReady, reducedMotion);
  return (
    <footer ref={footer} id="with-love" tabIndex={-1} className="scroll-mt-20 border-t border-[var(--op-line)] bg-[var(--op-paper)] px-6 py-10 text-center outline-none sm:py-12">
      <p className="op-script-heading text-[var(--op-pink-ink)]">{wedding.title}</p>
      <p className="mt-3 text-xs tracking-[0.04em]">{wedding.date}</p>
      <button type="button" onClick={onBackToTop} className="mx-auto mt-5 inline-flex min-h-11 items-center gap-2 text-xs underline decoration-[var(--op-line)] underline-offset-4">
        Back to top <ArrowUp size={14} aria-hidden="true" />
      </button>
    </footer>
  );
}
