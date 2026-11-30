import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { Bunting, Clouds } from "../components/Artwork";
import portrait from "../assets/portrait.webp";
import { event } from "../data/event";
import styles from "../styles/invitation.module.css";

export default function Hero({ opened }: { opened: boolean }) {
  return (
    <section id="home" className={`${styles.hero} ${opened ? styles.heroEntered : ""} relative overflow-hidden px-5 pb-12 pt-24 text-center sm:pb-16 sm:pt-28`}>
      <Bunting /><Clouds />
      <div className={`${styles.heroContent} relative mx-auto max-w-2xl`}>
        <svg viewBox="0 0 64 88" role="img" aria-label="Catholic cross" className="mx-auto mb-6 h-20 w-14 text-[#a67d35] sm:mb-7 sm:h-24 sm:w-16">
          <path d="M29 4h6v24h25v6H35v50h-6V34H4v-6h25V4Z" fill="currentColor" />
          <path d="M32 0c0 4-2 6-5 7 3 1 5 3 5 7 0-4 2-6 5-7-3-1-5-3-5-7ZM0 31c4 0 6-2 7-5 1 3 3 5 7 5-4 0-6 2-7 5-1-3-3-5-7-5Zm50 0c4 0 6-2 7-5 1 3 3 5 7 5-4 0-6 2-7 5-1-3-3-5-7-5ZM32 74c0 4-2 6-5 7 3 1 5 3 5 7 0-4 2-6 5-7-3-1-5-3-5-7Z" fill="currentColor" />
        </svg>
        <p className={`${styles.serif} mb-5 text-sm uppercase leading-relaxed sm:mb-7 sm:text-base`}>Please join us for the<br />christening of our little blessing</p>
        <div className="relative mx-auto max-w-[420px] pb-8">
          <figure className={`${styles.portrait} mx-auto w-[64vw] max-w-[270px] p-2`}>
            <Image src={portrait} alt="Ash Reyden in his white christening outfit with gold embroidery" priority sizes="(min-width: 422px) 254px, calc(64vw - 16px)" className="h-auto w-full rounded-[inherit]" />
          </figure>
        </div>
        <h1 className={`${styles.name} ${styles.heroName} relative -mt-2 mb-3 whitespace-nowrap text-[clamp(3rem,18vw,8rem)] leading-[1.25]`}>{event.name}</h1>
        <div className={`${styles.serif} mx-auto max-w-sm`}>
          <p className="text-xl font-bold">2026</p>
          <div className="my-1 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
            <p className={`${styles.dateWing} py-2 text-sm uppercase`}>Sunday</p>
            <p className="text-6xl font-bold leading-none sm:text-7xl">06</p>
            <p className={`${styles.dateWing} py-2 text-sm uppercase`}>12:00 noon</p>
          </div>
          <p className="text-lg font-bold uppercase tracking-[0.08em]">December</p>
        </div>
        <p className={`${styles.serif} mx-auto mt-5 max-w-sm text-base leading-relaxed`}>{event.church}</p>
        <p className={`${styles.serif} mt-3 text-sm italic`}>Reception at {event.reception}<br />{event.receptionAddress}</p>
        <a href="#details" aria-label="Scroll down to celebration details" className="mt-7 inline-flex min-h-12 flex-col items-center justify-center gap-1 py-2 text-sm text-[#346eaa] hover:underline hover:underline-offset-4">
          <span>Scroll down</span>
          <ChevronDown size={22} strokeWidth={1.5} aria-hidden="true" className={styles.scrollIcon} />
        </a>
      </div>
    </section>
  );
}
