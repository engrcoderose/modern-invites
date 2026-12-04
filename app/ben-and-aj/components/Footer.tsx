"use client";

import { ArrowUp, Heart } from "lucide-react";
import Reveal from "./Reveal";

interface FooterProps {
  bride: string;
  groom: string;
  dateDisplay: string;
  hashtag: string;
}

export default function Footer({
  bride,
  groom,
  dateDisplay,
  hashtag,
}: FooterProps) {
  return (
    <footer
      className="ba-footer ba-stationery ba-chocolate-paper ba-dark-paper relative isolate overflow-hidden px-5 pt-20 text-center text-[rgb(var(--ba-ink))] sm:px-8 sm:pt-28"
    >
      <Reveal className="relative z-10 mx-auto max-w-6xl" y={24}>
        <div
          className="footer-scroll-item flex items-center justify-center gap-5 text-[rgb(var(--ba-accent-dark))]"
          aria-hidden="true"
        >
          <span className="h-px w-14 bg-[rgb(var(--ba-clay))]" />
          <Heart size={18} strokeWidth={1.2} />
          <span className="h-px w-14 bg-[rgb(var(--ba-clay))]" />
        </div>
        <p className="footer-scroll-item mt-7 font-meaCulpa text-[clamp(4rem,10vw,9rem)] leading-[1.3]">
          {groom} <span className="text-[.55em] text-[rgb(var(--ba-accent-dark))]">&amp;</span>{" "}
          {bride}
        </p>
        <p className="footer-scroll-item mt-4 font-instrumentSerif text-2xl text-[rgb(var(--ba-muted))] lg:text-3xl">
          {dateDisplay} <span className="mx-2 text-[rgb(var(--ba-line))]">·</span> Tagaytay
        </p>
        <p className="footer-scroll-item mt-6 text-sm text-[rgb(var(--ba-accent-dark))] lg:text-lg">
          {hashtag || "We can’t wait to celebrate with you."}
        </p>
        <div className="footer-scroll-item mt-12 flex justify-center border-t border-[rgb(var(--ba-line))]/50 pt-7 text-xs text-[rgb(var(--ba-muted))] lg:text-sm">
          <a
            href="#invitation"
            className="inline-flex min-h-11 items-center gap-3 rounded-full border border-[rgb(var(--ba-line))] px-5 py-3 transition-colors hover:bg-white/10"
          >
            Back to top
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </Reveal>
      <p className="relative z-10 mt-9 pb-24 text-xs text-[rgb(var(--ba-muted))] sm:mt-12 sm:pb-8">
        Created by{" "}
        <a
          href="https://www.moderninvites.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center underline decoration-[rgb(var(--ba-line))] underline-offset-4 transition-colors hover:text-[rgb(var(--ba-accent-dark))] focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[rgb(var(--ba-accent-dark))]"
        >
          Modern Invites
        </a>
      </p>
    </footer>
  );
}
