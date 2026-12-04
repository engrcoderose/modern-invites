import Image from "next/image";
import StationeryFrame from "../components/StationeryFrame";
import { BrownFlowerWavyLine } from "../data/artwork";
import { palette } from "../data/wedding";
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
        <Reveal className="mt-8 sm:mt-10"><p className="font-instrumentSerif text-3xl uppercase sm:text-4xl">Formal attire</p><p className="mx-auto mt-5 max-w-xl text-base leading-8">We look forward to celebrating with you in an atmosphere of chocolate brown, olive green, and beige.</p></Reveal>
        <Reveal className="mt-10 sm:mt-14">
          <h3 className="font-instrumentSerif text-xl uppercase sm:text-2xl">Our wedding colors</h3>
          <ul aria-label="Wedding theme palette" className="mx-auto mt-4 flex max-w-3xl gap-1">{palette.map(color => <li key={color.name} className="flex flex-1 flex-col gap-3"><span aria-hidden="true" className="h-10 sm:h-14" style={{backgroundColor:color.color}} /><span className="text-sm">{color.name}</span></li>)}</ul>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[rgb(var(--ba-muted))]">Our final outfit inspiration and guest color guide will follow. These swatches describe the wedding theme; additional attire requirements have not yet been confirmed.</p>
        </Reveal>
      </div>
    </section>
  );
}
