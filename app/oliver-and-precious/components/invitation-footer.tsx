"use client";

import { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import { wedding } from "../data";
import { useScrollReveals } from "./use-scroll-reveals";
import { ThankYouArtwork } from "./invitation-artwork";

export function InvitationFooter({ onBackToEnvelope, revealReady }: { onBackToEnvelope: () => void; revealReady: boolean }) {
  const footer = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  useScrollReveals(footer, revealReady, reducedMotion);
  return (
    <footer ref={footer} id="with-love" tabIndex={-1} aria-labelledby="op-thank-you-title" className="relative isolate flex min-h-[calc(100svh-70px)] scroll-mt-20 flex-col items-center justify-center gap-8 overflow-hidden bg-[#fff8ed] px-7 py-20 text-center outline-none sm:gap-10 sm:py-24">
      <ThankYouArtwork />
      <figure className="relative z-[1] w-full max-w-[220px]">
        {wedding.gifts.registryQr ? <>
          <a href={wedding.gifts.registryQr} target="_blank" rel="noreferrer" aria-label="Open a larger gift QR code (opens in a new tab)" className="relative block aspect-square w-full">
            <Image src={wedding.gifts.registryQr} alt={`Gift QR code for ${wedding.title}`} fill sizes="220px" unoptimized className="object-contain" />
          </a>
          <figcaption className="mt-3 text-xs leading-relaxed">{wedding.thankYou.qrInstruction}</figcaption>
        </> : <div className="flex aspect-square items-center justify-center border border-dashed border-[var(--op-line)] px-7 text-sm leading-relaxed">
          {wedding.gifts.registryMessage}
        </div>}
      </figure>
      <div className="relative z-[1] flex w-full max-w-[430px] flex-col items-center gap-6">
        <h2 id="op-thank-you-title" className="op-thank-you-heading">{wedding.thankYou.title}</h2>
        <div className="space-y-5 text-sm leading-[1.8] sm:text-base">
          <p>{wedding.thankYou.introduction}</p>
          <p>{wedding.thankYou.giftMessage}</p>
          <p>{wedding.thankYou.closingMessage}</p>
        </div>
        <p className="text-sm">{wedding.thankYou.signOff}</p>
        <p className="op-couple-names uppercase text-[var(--op-pink-ink)]">{wedding.groomShort} and {wedding.brideShort}</p>
        <p className="text-xs tracking-[0.04em]">{wedding.date}</p>
      </div>
      <button type="button" onClick={onBackToEnvelope} className="relative z-[1] inline-flex min-h-11 items-center text-xs uppercase tracking-[0.08em] underline decoration-[var(--op-line)] underline-offset-4">
        Back to envelope
      </button>
    </footer>
  );
}
