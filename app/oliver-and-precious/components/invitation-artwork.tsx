import Image from "next/image";
import { designMedia } from "../data/design-media";
import heroCallaPastel from "../assets/design/hero-calla-pastel.webp";
import heroCallaOutline from "../assets/design/hero-calla-outline.webp";
import pinkCallaLilies from "../assets/design/timeline-pink-calla-lilies.webp";

const laceStyle = {
  maskImage: `url(${designMedia.laceUpperLeft.src})`,
  WebkitMaskImage: `url(${designMedia.laceUpperLeft.src})`,
  aspectRatio: `${designMedia.laceUpperLeft.width} / ${designMedia.laceUpperLeft.height}`,
};

const callaOutlineStyle = {
  maskImage: `url(${heroCallaOutline.src})`,
  WebkitMaskImage: `url(${heroCallaOutline.src})`,
  aspectRatio: `${heroCallaOutline.width} / ${heroCallaOutline.height}`,
};

export function PaperTexture() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <Image src={designMedia.ivoryPaper} alt="" fill sizes="100vw" className="op-parallax-layer object-cover" />
    </div>
  );
}

export function GiftLaceCorners() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <span className="op-gift-lace absolute -left-3 -top-3 w-[28%] max-w-[240px]" style={laceStyle} />
      <span className="op-gift-lace absolute -bottom-3 -right-3 w-[28%] max-w-[240px] rotate-180" style={laceStyle} />
    </div>
  );
}

export function ThankYouArtwork() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <span className="op-thank-you-calla absolute -left-3 -top-3 w-[32%] max-w-[220px] -scale-y-100" style={callaOutlineStyle} />
      <span className="op-thank-you-calla absolute -right-3 -top-3 w-[32%] max-w-[220px] rotate-180" style={{ ...callaOutlineStyle, backgroundColor: "#e69bb7" }} />
      <Image src={pinkCallaLilies} alt="" sizes="(min-width: 1024px) 180px, (min-width: 640px) 150px, 100px" className="absolute -bottom-6 -left-6 h-auto w-[100px] -rotate-[15deg] opacity-90 sm:w-[150px] lg:w-[180px]" />
      <Image src={pinkCallaLilies} alt="" sizes="(min-width: 1024px) 180px, (min-width: 640px) 150px, 100px" className="absolute -bottom-6 -right-6 h-auto w-[100px] rotate-[15deg] -scale-x-100 opacity-90 sm:w-[150px] lg:w-[180px]" />
    </div>
  );
}

export function InvitationArtwork() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <PaperTexture />
      <Image src={heroCallaPastel} alt="" sizes="(min-width: 1024px) 280px, (min-width: 640px) 220px, (min-width: 429px) 180px, 42vw" className="op-invitation-pastel absolute -left-6 -top-3 h-auto w-[42%] max-w-[180px] -scale-y-100 sm:w-[220px] sm:max-w-none lg:w-[280px]" />
      <Image src={heroCallaPastel} alt="" sizes="(min-width: 1024px) 280px, (min-width: 640px) 220px, (min-width: 429px) 180px, 42vw" className="op-invitation-pastel absolute -right-6 -top-3 h-auto w-[42%] max-w-[180px] rotate-180 sm:w-[220px] sm:max-w-none lg:w-[280px]" />
      <span className="op-invitation-calla absolute -bottom-3 -left-6 w-[42%] max-w-[180px] -scale-x-100 sm:w-[220px] sm:max-w-none lg:w-[280px]" style={callaOutlineStyle} />
      <span className="op-invitation-calla absolute -bottom-3 -right-6 w-[42%] max-w-[180px] sm:w-[220px] sm:max-w-none lg:w-[280px]" style={callaOutlineStyle} />
    </div>
  );
}
