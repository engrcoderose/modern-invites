import Image from "next/image";
import lace from "../assets/design/attire-lace.webp";
import flowers from "../assets/design/attire-floral-corner.webp";

export function AttireArtwork() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="op-attire-lace absolute inset-x-0 top-0 h-[560px] max-h-full opacity-[0.14]" style={{ backgroundImage: `url(${lace.src})` }} />
      <Image src={flowers} alt="" sizes="(max-width: 640px) 120px, 240px" className="op-attire-flowers absolute -bottom-2 -left-3 w-[120px] opacity-65 sm:w-[180px] lg:w-[240px]" />
      <Image src={flowers} alt="" sizes="(max-width: 640px) 120px, 240px" className="op-attire-flowers absolute -bottom-2 -right-3 w-[120px] -scale-x-100 opacity-65 sm:w-[180px] lg:w-[240px]" />
    </div>
  );
}
