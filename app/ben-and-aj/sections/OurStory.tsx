import Image from "next/image";
import Reveal from "../components/Reveal";
import StoryNarrative from "../components/StoryNarrative";
import { storyImages } from "../data/story-media";
import goldFrame from "../assets/artwork/story-gold-oval-v1.webp";
import lace from "../assets/artwork/story-ivory-lace-v1.webp";
import flowers from "../assets/artwork/ivory-opening-florals-v1.png";
import type { CSSProperties } from "react";
import ArtworkScroll from "../components/motion/ArtworkScroll";

export default function Story() {
  const { main, detail, portrait, backdrop } = storyImages;
  const backdropRatio = backdrop.src.width / backdrop.src.height;

  return (
    <section id="story" aria-labelledby="story-title" className="text-[rgb(var(--ba-ink))]">
      <div className="ba-story-board relative isolate overflow-hidden px-3 pb-56 pt-32 sm:px-8 md:pb-80 md:pt-44 lg:px-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 overflow-hidden sm:h-96">
          <Image src={backdrop.src} alt="" fill
            sizes={`(max-width:639px) max(100vw, calc(20rem * ${backdropRatio})), max(100vw, calc(24rem * ${backdropRatio}))`}
            style={{ objectPosition: backdrop.position }} className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/75 to-[rgb(var(--ba-chocolate))]" />
        </div>
        <ArtworkScroll reverse className="absolute -bottom-20 -left-12 -z-10 w-[70vw] max-w-[620px] -rotate-12 opacity-[.14]">
          <Image src={flowers} alt="" sizes="(max-width:767px) 70vw,620px" className="h-auto w-full" />
        </ArtworkScroll>

        <div className="ba-story-paper ba-stationery ba-ivory-paper relative isolate mx-auto max-w-6xl px-6 pb-32 pt-8 md:px-12 md:pb-44 md:pt-14 lg:px-16"
          style={{ "--ba-story-lace": `url(${lace.src})` } as CSSProperties}>
          <div aria-hidden="true" className="ba-story-lace pointer-events-none absolute inset-x-0 -top-8 h-10 rotate-180 sm:-top-12 sm:h-14" />
          <div aria-hidden="true" className="ba-story-lace pointer-events-none absolute inset-x-0 -bottom-8 h-10 sm:-bottom-12 sm:h-14" />

          <div className="relative grid items-start gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
            <Reveal y={24} className="relative z-10 -mt-24 mb-2 w-[64%] max-w-sm lg:-mt-36 lg:mb-0 lg:w-full">
              <figure className="ba-story-print relative aspect-[4/5] w-full overflow-hidden">
                <Image src={main.src} alt={main.alt} fill quality={85}
                  sizes="(max-width:767px) calc((100vw - 72px) * .64), (max-width:1023px) 384px, (max-width:1279px) 34vw,384px"
                  style={{ objectPosition: main.position }} className="object-cover" />
              </figure>
              <figure className="ba-story-print relative -mr-[12%] -mt-12 ml-auto aspect-[4/5] w-[58%] rotate-[5deg] overflow-hidden border-4 border-[rgb(var(--ba-paper))] sm:-mt-20">
                <Image src={detail.src} alt={detail.alt} fill
                  sizes="(max-width:767px) calc((100vw - 72px) * .3712), (max-width:1023px) 223px, (max-width:1279px) 20vw,223px"
                  style={{ objectPosition: detail.position }} className="object-cover" />
              </figure>
            </Reveal>
            <div className="relative min-w-0">
              <Reveal y={16}>
                <h2 id="story-title" className="mb-6 font-instrumentSerif text-4xl font-normal uppercase leading-tight tracking-[-.02em] sm:text-5xl">
                  Our <span className="font-imperial text-[1.2em] normal-case">Story</span>
                </h2>
              </Reveal>
              <StoryNarrative />
            </div>
          </div>

          <Reveal y={20} className="absolute -bottom-[168px] right-[8%] z-20 w-[48%] max-w-[200px] md:-bottom-64 md:w-[29%] md:max-w-[300px]">
            <figure className="ba-story-gold-frame relative aspect-[4/5] -rotate-[8deg]">
              <div className="absolute bottom-[11%] left-[11%] right-[12%] top-[10%] overflow-hidden rounded-[50%]">
                <Image src={portrait.src} alt={portrait.alt} fill quality={85}
                  sizes="(max-width:767px) min(46.2vw,193px), (max-width:1023px) 28vw,289px" className="origin-[50%_20%] scale-125 object-cover"
                  style={{ objectPosition: portrait.position }} />
              </div>
              <Image src={goldFrame} alt="" aria-hidden="true" fill sizes="(max-width:767px) min(48vw,200px),300px" className="pointer-events-none object-contain" />
            </figure>
          </Reveal>
        </div>
      </div>

    </section>
  );
}

