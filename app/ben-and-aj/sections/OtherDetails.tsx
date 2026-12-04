import Image from "next/image";
import { BrownFlower2 } from "../data/artwork";
import Reveal from "../components/Reveal";
import ArtworkScroll from "../components/motion/ArtworkScroll";

export default function OtherDetails() {
  return (
    <section id="useful-information" aria-labelledby="other-details-title" className="ba-stationery ba-olive-paper ba-dark-paper relative isolate overflow-hidden px-5 py-20 text-center text-[rgb(var(--ba-ink))] sm:px-8 sm:py-28">
      <Reveal className="mx-auto max-w-3xl">
        <ArtworkScroll className="mx-auto mb-6 w-48"><Image src={BrownFlower2} alt="" sizes="192px" className="h-auto w-full" /></ArtworkScroll>
        <h2 id="other-details-title" className="font-instrumentSerif text-5xl sm:text-6xl">Other <span className="font-meaCulpa text-[rgb(var(--ba-accent-dark))]">Details</span></h2>
        <div className="mx-auto mt-9 grid max-w-2xl gap-8 sm:grid-cols-2">
          <div><h3 className="font-instrumentSerif text-3xl">Little guests welcome</h3><p className="mt-4 text-base leading-8">Children are welcome. Please follow the names included on your invitation.</p></div>
          <div><h3 className="font-instrumentSerif text-3xl">An intimate celebration</h3><p className="mt-4 text-base leading-8">We can accommodate the guests named on your invitation, with no additional plus-ones.</p></div>
        </div>
      </Reveal>
    </section>
  );
}
