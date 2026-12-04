"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import { designMedia } from "../data/design-media";
import { wedding } from "../data";

export default function OpeningScreen({ onOpen, onOpened }: { onOpen: () => void; onOpened: () => void }) {
  const [opening, setOpening] = useState(false);
  const [backgroundReady, setBackgroundReady] = useState(false);
  const [envelopeReady, setEnvelopeReady] = useState(false);
  const [flowersReady, setFlowersReady] = useState(false);
  const [sealReady, setSealReady] = useState(false);
  const [fontReady, setFontReady] = useState(false);
  const entrance = useRef<HTMLDivElement>(null);
  const activated = useRef(false);
  const reducedMotion = useReducedMotion();
  const ready = backgroundReady && envelopeReady && flowersReady && sealReady && fontReady;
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
    void Promise.all([
      document.fonts.load('400 12px "OP Noto Serif"'),
      document.fonts.load('400 54px "OP Instrument Serif"'),
    ]).catch(() => {}).then(() => document.fonts.ready).then(() => {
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
      <motion.div className="absolute inset-0" style={{ opacity: backgroundOpacity }} aria-hidden="true">
        <Image src={designMedia.openingSeaside} alt="" fill priority sizes="(max-aspect-ratio: 147 / 107) 138vh, 100vw" className="object-cover object-[65%_center]" onLoad={() => setBackgroundReady(true)} onError={() => setBackgroundReady(true)} />
        <div className="op-opening-wash absolute inset-0" />
      </motion.div>
      <div className="relative mx-auto flex h-full w-full max-w-[680px] flex-col items-center justify-center gap-4 px-6 py-6 [@media(max-height:550px)]:gap-3 [@media(max-height:550px)]:py-4">
        <motion.div className="flex shrink-0 flex-col items-center gap-4 text-center text-[#fffaf1]" style={{ opacity: envelopeOpacity }}>
          <h1 id="op-opening-title" className="op-envelope-names uppercase"><span className="block">{wedding.groomShort} &amp;</span><span className="block">{wedding.brideShort}</span></h1>
          <p className="text-sm tracking-[0.08em] sm:text-base">{wedding.openingDate}</p>
        </motion.div>
        <motion.button type="button" className="op-envelope-button relative block w-[min(80vw,480px,55svh)] max-w-full shrink-0 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#fffaf1] [@media(max-height:550px)]:w-[min(55vw,38svh)]" disabled={!ready || opening} onClick={openInvitation} aria-label={`Open ${wedding.title}’s wedding invitation`} style={{ opacity: envelopeOpacity, scale: envelopeScale, y: envelopeY }}>
          <span className="relative block">
            <Image src={designMedia.envelope} alt="Ivory lace-trimmed envelope with calla lilies and an O&P gold wax seal" priority sizes="(max-width: 600px) 80vw, 480px" className="block h-auto w-full" onLoad={() => setEnvelopeReady(true)} onError={() => setEnvelopeReady(true)} />
            <Image src={designMedia.callaLilies} alt="" aria-hidden="true" priority sizes="(max-width: 600px) 21vw, 125px" className="pointer-events-none absolute left-0 top-0 h-auto w-[26%]" onLoad={() => setFlowersReady(true)} onError={() => setFlowersReady(true)} />
            {/* Align the cutout over the stamp baked into the envelope artwork. */}
            <Image src={designMedia.waxSeal} alt="" aria-hidden="true" priority sizes="(max-width: 600px) 16.8vw, 101px" className="pointer-events-none absolute left-[49.2%] top-[67.6%] h-auto w-[21%] -translate-x-1/2 -translate-y-1/2" onLoad={() => setSealReady(true)} onError={() => setSealReady(true)} />
          </span>
          <motion.span className="op-envelope-prompt mx-auto mt-4 inline-block rounded-full px-5 py-3 text-center text-[10px] uppercase tracking-[0.08em] sm:text-[11px]" style={{ opacity: promptOpacity }}>{ready ? "Tap the envelope to open" : "Preparing your invitation…"}</motion.span>
        </motion.button>
      </div>
    </div>
  );
}
