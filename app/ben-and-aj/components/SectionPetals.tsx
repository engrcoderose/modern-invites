import { WhitePetals as Petals, PinkPetals } from "../data/artwork";
import Image from "next/image";
import ArtworkScroll from "./motion/ArtworkScroll";

/** Scattered petals kept behind the section's text and interactive content. */
export default function SectionPetals({ variant = "white", moving = false }: { variant?: "white" | "pink"; moving?: boolean }) {
  const image = variant === "pink" ? PinkPetals : Petals;
  return (
    <div aria-hidden="true" className="ba-botanical pointer-events-none absolute inset-0 overflow-hidden select-none">
      {moving ? <>
        <ArtworkScroll className="absolute -left-16 -top-16 w-[240px] rotate-[-18deg] opacity-45 drop-shadow-[0_2px_3px_rgba(136,100,86,0.12)] sm:-left-12 sm:w-[420px]">
          <Image src={image} alt="" sizes="(max-width: 640px) 240px, 420px" className="h-auto w-full" />
        </ArtworkScroll>
        <ArtworkScroll reverse className="absolute -bottom-20 -right-14 w-[220px] rotate-[155deg] opacity-40 drop-shadow-[0_2px_3px_rgba(136,100,86,0.12)] sm:-right-8 sm:w-[380px]">
          <Image src={image} alt="" sizes="(max-width: 640px) 220px, 380px" className="h-auto w-full" />
        </ArtworkScroll>
      </> : <><Image
        src={image}
        alt=""
        sizes="(max-width: 640px) 240px, 420px"
        className="absolute -left-16 -top-16 h-auto w-[240px] rotate-[-18deg] opacity-45 drop-shadow-[0_2px_3px_rgba(136,100,86,0.12)] sm:-left-12 sm:w-[420px]"
      />
      <Image
        src={image}
        alt=""
        sizes="(max-width: 640px) 220px, 380px"
        className="absolute -bottom-20 -right-14 h-auto w-[220px] rotate-[155deg] opacity-40 drop-shadow-[0_2px_3px_rgba(136,100,86,0.12)] sm:-right-8 sm:w-[380px]"
      />
      </>}
    </div>
  );
}
