import Image from "next/image";
import StationeryFrame from "../components/StationeryFrame";
import { BrownFlowerWavyLine } from "../data/artwork";
import { dressCode } from "../data/wedding";
import Reveal from "../components/Reveal";
import embossedPaper from "../assets/artwork/embossed-floral-paper-v1.webp";
import ArtworkScroll from "../components/motion/ArtworkScroll";

export default function Attire() {
  return (
    <section id="dress-code" aria-labelledby="attire-title" className="relative isolate scroll-mt-20 overflow-hidden border-t border-[rgb(var(--ba-line))]/60 bg-[#ece7df] px-4 py-16 text-[rgb(var(--ba-ink))] sm:px-8 sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <Image src={embossedPaper} alt="" fill sizes="100vw" className="object-cover" />
        <ArtworkScroll className="absolute -left-24 -top-8 w-56 sm:w-80 lg:w-96"><Image src={BrownFlowerWavyLine} alt="" data-original-colors sizes="(max-width:639px) 224px, 384px" className="h-auto w-full" /></ArtworkScroll>
        <ArtworkScroll reverse className="absolute -bottom-8 -right-24 w-56 rotate-180 sm:w-80 lg:w-96"><Image src={BrownFlowerWavyLine} alt="" data-original-colors sizes="(max-width:639px) 224px, 384px" className="h-auto w-full" /></ArtworkScroll>
      </div>
      <div className="ba-stationery ba-olive-paper ba-dark-paper relative isolate mx-auto max-w-4xl px-7 py-14 text-center text-[rgb(var(--ba-ink))] sm:px-14 sm:py-20">
        <StationeryFrame />
        <Reveal><h2 id="attire-title" className="font-imperial text-6xl leading-tight text-[rgb(var(--ba-accent-dark))] sm:text-8xl">Dress code</h2></Reveal>
        <Reveal className="mt-8 sm:mt-10"><p className="font-instrumentSerif text-3xl uppercase sm:text-4xl">{dressCode.attire}</p><p className="mx-auto mt-5 max-w-xl text-base leading-8">{dressCode.guidance}</p></Reveal>
        <Reveal className="mt-10 sm:mt-14">
          <h3 className="font-instrumentSerif text-xl uppercase sm:text-2xl">Dress motif</h3>
          <ul aria-label="Dress motif colors" className="mx-auto mt-6 grid max-w-lg grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-4">
            {dressCode.colors.map(color => <li key={color.name} className="flex min-w-0 flex-col items-center gap-3">
              <span aria-hidden="true" className="h-16 w-16 rounded-full border-2 border-white/80 shadow-sm sm:h-20 sm:w-20" style={{ backgroundColor: color.color }} />
              <span className="text-sm">{color.name}</span>
            </li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
