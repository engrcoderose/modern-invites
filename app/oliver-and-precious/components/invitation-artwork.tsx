import Image from "next/image";
import { designMedia } from "../data/design-media";

const laceStyle = {
  maskImage: `url(${designMedia.laceUpperLeft.src})`,
  WebkitMaskImage: `url(${designMedia.laceUpperLeft.src})`,
  aspectRatio: `${designMedia.laceUpperLeft.width} / ${designMedia.laceUpperLeft.height}`,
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

export function InvitationArtwork() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <PaperTexture />
      <span className="op-invitation-lace absolute -left-3 -top-3 w-[38%] max-w-[250px] [@media(max-width:700px)]:w-[34%]" style={laceStyle} />
      <span className="op-invitation-lace absolute -right-3 -top-3 w-[38%] max-w-[250px] -scale-x-100 [@media(max-width:700px)]:w-[34%]" style={laceStyle} />
      <Image src={designMedia.gumamela} alt="" sizes="(max-width: 700px) 110px, 200px" className="op-gumamela absolute -bottom-4 -left-5 w-[110px] -scale-x-100 sm:w-[160px] lg:w-[200px]" />
      <Image src={designMedia.gumamela} alt="" sizes="(max-width: 700px) 110px, 200px" className="op-gumamela absolute -bottom-4 -right-5 w-[110px] sm:w-[160px] lg:w-[200px]" />
    </div>
  );
}
