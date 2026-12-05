import Image from "next/image";
import { parents, sponsors, weddingParty } from "../data/entourage";
import { BrownFlower2, FlowerPattern } from "../data/artwork";
import Reveal from "../components/Reveal";
import AmbientArtwork from "../components/motion/AmbientArtwork";
import effects from "../styles/scroll-effects.module.css";

export default function Entourage() {
  return (
    <section id="entourage" aria-labelledby="entourage-title" className="ba-entourage ba-stationery relative isolate min-h-svh scroll-mt-20 overflow-hidden px-5 py-20 text-[rgb(var(--ba-ivory))] sm:px-8 sm:py-28">
      <div aria-hidden="true" className="ba-entourage-pattern pointer-events-none absolute inset-0" style={{ backgroundImage: `url(${FlowerPattern.src})` }} />
      <div className="relative mx-auto max-w-4xl">
        <Reveal className="mb-12 text-center sm:mb-16">
          <AmbientArtwork className="mx-auto mb-5 w-48 sm:w-60"><Image src={BrownFlower2} alt="" sizes="(min-width: 640px) 240px, 192px" className="h-auto w-full" /></AmbientArtwork>
          <h2 id="entourage-title" className="font-imperial text-[clamp(3.25rem,10vw,6rem)] leading-tight">Wedding Entourage</h2>
          <div aria-hidden="true" className="mx-auto mt-6 flex items-center justify-center gap-4"><span className="h-px w-16 bg-current opacity-40" /><span className="size-1.5 rotate-45 border border-current" /><span className="h-px w-16 bg-current opacity-40" /></div>
        </Reveal>
        <div className="grid grid-cols-2 items-start gap-x-5 gap-y-10 sm:gap-x-16 sm:gap-y-14">
          {parents.map((group,index) => (
            <Reveal key={group.role} x={index === 0 ? -18 : 18} className={`min-w-0 ${index === 0 ? "text-right" : "text-left"}`}>
              <h3 className="mb-4 text-xs uppercase leading-5 tracking-wide sm:text-sm">{group.role}</h3>
              <ul className="space-y-1 font-instrumentSerif text-lg leading-relaxed sm:text-2xl">{group.names.map(name => <li key={name}>{name}</li>)}</ul>
            </Reveal>
          ))}
          <Reveal className="ba-entourage-sponsors relative col-span-2 py-8 text-center sm:py-10">
            <h3 className="mb-6 text-sm uppercase tracking-[.14em]">Principal sponsors</h3>
            <ul className="mx-auto max-w-2xl space-y-4 font-instrumentSerif text-base leading-relaxed sm:text-xl">
              {sponsors.map((pair, index) => <li key={pair.join()} style={{ transitionDelay: `${Math.min(index, 8) * 45}ms` }} className={`${effects.staggerItem} grid gap-x-4 ${pair.length === 1 ? "grid-cols-1" : "grid-cols-2"} sm:gap-x-10`}>{pair.map((name,index) => <span key={name} className={pair.length === 1 ? "text-center" : index === 0 ? "text-right" : "text-left"}>{name}</span>)}</li>)}
            </ul>
          </Reveal>
          {weddingParty.map((group,index) => {
            const centered = ["Veil","Little bride","Coin bearer","Flower girls","Offertory"].includes(group.role);
            return (
              <Reveal key={group.role} x={centered ? 0 : index % 2 === 0 ? -18 : 18} className={`min-w-0 text-center ${centered ? "col-span-2" : "col-span-2 md:col-span-1"}`}>
                <h3 className="mb-4 text-sm uppercase tracking-[.14em]">{group.role}</h3>
                {"pairs" in group ? <ul className="mx-auto max-w-2xl space-y-4 font-instrumentSerif text-xl leading-relaxed sm:text-2xl">
                  {group.pairs.map((pair, pairIndex) => <li key={pair.join()} className={`${effects.staggerItem} grid grid-cols-2 gap-x-4 sm:gap-x-10`} style={{ transitionDelay: `${pairIndex * 45}ms` }}>
                    {pair.map((name, nameIndex) => <span key={name} className={nameIndex === 0 ? "text-right" : "text-left"}>{name}</span>)}
                  </li>)}
                </ul> : <ul className="space-y-1 font-instrumentSerif text-xl leading-relaxed sm:text-2xl">{group.names.map((name, nameIndex) => <li key={name} className={effects.staggerItem} style={{ transitionDelay: `${Math.min(nameIndex, 8) * 45}ms` }}>{name}</li>)}</ul>}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
