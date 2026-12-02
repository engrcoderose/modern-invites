"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import { designMedia } from "../data/design-media";
import { wedding } from "../data";

export default function OpeningScreen({ onOpen, onOpened }: { onOpen: () => void; onOpened: () => void }) {
  const [opening, setOpening] = useState(false);
  const [gardenReady, setGardenReady] = useState(false);
  const [envelopeReady, setEnvelopeReady] = useState(false);
  const [fontReady, setFontReady] = useState(false);
  const entrance = useRef<HTMLDivElement>(null);
  const activated = useRef(false);
  const reducedMotion = useReducedMotion();
  const ready = gardenReady && envelopeReady && fontReady;
  const backgroundOpacity = useMotionValue(0);
  const envelopeOpacity = useMotionValue(0);
  const envelopeScale = useMotionValue(1);
  const envelopeY = useMotionValue(0);
  const promptOpacity = useMotionValue(1);

  useEffect(() => {
    const animation = animate(backgroundOpacity, ready && !opening ? 1 : 0, {
      duration: reducedMotion ? 0.18 : opening ? 0.85 : 0.6,
      delay: opening && !reducedMotion ? 0.4 : 0,
      ease: "easeInOut",
      onComplete: opening ? onOpened : undefined,
    });
    return () => animation.stop();
  }, [backgroundOpacity, ready, opening, reducedMotion, onOpened]);

  useEffect(() => {
    const animations = [
      animate(envelopeOpacity, ready && !opening ? 1 : 0, {
        duration: reducedMotion ? 0.15 : 0.65,
        delay: opening && !reducedMotion ? 0.3 : 0,
      }),
      animate(envelopeScale, opening && !reducedMotion ? 1.08 : 1, { duration: reducedMotion ? 0 : 0.9 }),
      animate(envelopeY, opening && !reducedMotion ? -22 : 0, { duration: reducedMotion ? 0 : 0.9 }),
      animate(promptOpacity, opening ? 0 : 1, { duration: reducedMotion ? 0.1 : 0.2 }),
    ];
    return () => animations.forEach((animation) => animation.stop());
  }, [ready, opening, reducedMotion, envelopeOpacity, envelopeScale, envelopeY, promptOpacity]);

  useEffect(() => {
    entrance.current?.focus({ preventScroll: true });
    let cancelled = false;
    void document.fonts.load('400 12px "OP Noto Serif"').catch(() => {}).then(() => document.fonts.ready).then(() => {
      if (!cancelled) setFontReady(true);
    });
    return () => { cancelled = true; };
  }, []);

  function openInvitation() {
    if (!ready || activated.current) return;
    activated.current = true;
    onOpen();
    setOpening(true);
  }

  return (
    <div ref={entrance} tabIndex={-1} className="op-opening-screen fixed inset-0 z-[100] h-dvh overflow-hidden bg-[#f8f7eb] outline-none" role="dialog" aria-modal="true" aria-labelledby="op-opening-title" aria-busy={!ready || opening} onKeyDown={(event) => {
      if (event.key === "Tab") {
        event.preventDefault();
        entrance.current?.querySelector<HTMLButtonElement>("button:not(:disabled)")?.focus();
      }
      if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        openInvitation();
      }
    }}>
      <h1 id="op-opening-title" className="sr-only">{wedding.title} — your wedding invitation</h1>
      <motion.div className="absolute inset-0" style={{ opacity: backgroundOpacity }} aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 h-[100vw] w-[100dvh] -translate-x-1/2 -translate-y-1/2 -rotate-90">
          <Image src={designMedia.openingPond} alt="" fill priority sizes="100vh" className="object-cover" onLoad={() => setGardenReady(true)} onError={() => setGardenReady(true)} />
        </div>
        <div className="op-garden-wash absolute inset-0" />
      </motion.div>
      <div className="relative mx-auto flex h-full w-full max-w-[680px] flex-col items-center justify-center gap-6 px-6 py-8">
        <motion.button type="button" className="op-envelope-button relative block w-[min(80vw,480px)] max-w-full rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#fffaf1]" disabled={!ready || opening} onClick={openInvitation} aria-label={`Open ${wedding.title}’s wedding invitation`} style={{ opacity: envelopeOpacity, scale: envelopeScale, y: envelopeY }}>
          <Image src={designMedia.envelope} alt="Ivory lace-trimmed envelope sealed with gold wax and decorated with flowers" priority sizes="(max-width: 700px) 80vw, 480px" className="block h-auto w-full" onLoad={() => setEnvelopeReady(true)} onError={() => setEnvelopeReady(true)} />
          <motion.span className="op-envelope-prompt mx-auto mt-6 inline-block rounded-full px-5 py-3 text-center text-[12px] tracking-[0.08em]" style={{ opacity: promptOpacity }}>{ready ? "Tap the envelope to open" : "Preparing your invitation…"}</motion.span>
        </motion.button>
      </div>
    </div>
  );
}
