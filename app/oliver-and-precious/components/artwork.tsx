import Image from "next/image";
import { media } from "../data/media";
import { wedding } from "../data";
import { BotanicalOrnament } from "./botanical-ornament";

export function Ornament({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 170 34"
      fill="none"
      aria-hidden="true"
    >
      <path d="M8 17h47m60 0h47" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 5" strokeLinecap="round" />
      <path d="M85 26s-16-8-16-16c0-7 11-10 16-3 5-7 16-4 16 3 0 8-16 16-16 16Z" fill="#e7bcc1" stroke="currentColor" strokeWidth="1" />
      <circle cx="59" cy="17" r="3" fill="#b8bb96" />
      <circle cx="111" cy="17" r="3" fill="#b5b0f0" />
    </svg>
  );
}

export function StationeryCorners() {
  return (
    <div className="op-stationery-corners pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <BotanicalOrnament className="absolute -left-7 -bottom-5 size-[180px] sm:size-[260px]" />
      <BotanicalOrnament className="absolute -right-7 -top-5 size-[160px] rotate-180 sm:size-[240px]" />
    </div>
  );
}

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <span aria-label={wedding.title} className={`op-monogram ${className}`}>
      <Image src={media.monogram} alt="" fill sizes="240px" />
    </span>
  );
}
