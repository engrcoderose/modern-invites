import { ArrowUpRight } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionPetals from "../components/SectionPetals";
import { giftNote, giftRegistries } from "../data/invitation";

export default function GiftRegistrySection() {
  return (
    <section id="gifts" aria-labelledby="gift-title" className="ba-stationery ba-ivory-paper relative isolate scroll-mt-16 overflow-hidden px-5 py-16 text-[rgb(var(--ba-ink))] sm:px-8 sm:py-24">
      <SectionPetals variant="pink" moving />
      <Reveal className="relative mx-auto max-w-5xl text-center">
        <p className="text-[10px] uppercase tracking-[.3em] text-[rgb(var(--ba-accent-dark))] sm:text-xs">Gifts</p>
        <h2 id="gift-title" className="mt-6 font-instrumentSerif text-[clamp(3rem,7vw,7rem)] font-normal leading-[1.08] tracking-[-.025em]">
          Your presence is our<br /><span className="mt-4 block font-meaCulpa text-[rgb(var(--ba-accent-dark))] sm:mt-6">greatest gift.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-sm leading-7 text-[rgb(var(--ba-muted))] sm:text-base sm:leading-8">{giftNote}</p>
        {giftRegistries.length > 0 && (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {giftRegistries.map(registry => (
              <li key={registry.url}>
                <a href={registry.url} target="_blank" rel="noopener noreferrer" className="group flex h-full items-center justify-between gap-4 rounded-xl border border-[rgb(var(--ba-line))]/40 bg-[rgb(var(--ba-paper))] p-6 text-left transition-colors hover:bg-[rgb(var(--ba-cream))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[rgb(var(--ba-accent))]">
                  <span><span className="block font-instrumentSerif text-2xl">{registry.name}</span>{registry.description && <span className="mt-2 block text-xs leading-6 text-[rgb(var(--ba-muted))]">{registry.description}</span>}<span className="mt-4 block text-xs text-[rgb(var(--ba-accent-dark))]">View registry <span className="sr-only">(opens in a new tab)</span></span></span>
                  <ArrowUpRight size={20} className="shrink-0 text-[rgb(var(--ba-accent-dark))]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </Reveal>
    </section>
  );
}
