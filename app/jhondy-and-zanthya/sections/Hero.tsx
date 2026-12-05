import { wedding } from "../data/wedding";
import GardenScene from "../components/GardenScene";
import LaceCard from "../components/LaceCard";

export default function Hero() {
  return <section id="invitation" aria-labelledby="jz-title" className="jz-hero relative isolate flex min-h-[560px] items-center overflow-hidden px-4 pb-12 pt-24 sm:min-h-[720px] sm:pb-16 sm:pt-32"><GardenScene />
    <LaceCard><h1 id="jz-title" className="jz-card-names">Jhondy <span>&amp;</span><span className="block sm:inline"> Zanthya Jarnielle</span></h1><p className="mt-[3cqw] text-sm leading-6">{wedding.dateDisplay}<br />Tagum City, Philippines</p></LaceCard>
  </section>;
}
