import Image from "next/image";
import { Church, Utensils } from "lucide-react";
import cloud from "../assets/cloud-design.webp";
import softCloud from "../assets/cloud-design-2.webp";
import ScrollReveal from "../components/ScrollReveal";
import { event, program } from "../data/event";
import styles from "../styles/invitation.module.css";

const programIcons = [Church, Utensils];

export default function Program() {
  return <section id="program" aria-labelledby="ash-program-title" className="relative isolate scroll-mt-6 overflow-hidden bg-[#f0f8fc] px-6 py-16 sm:py-24">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <Image src={softCloud} alt="" unoptimized className={`${styles.leftCloud} absolute -left-6 top-5 h-auto w-28 opacity-70 sm:left-[4%] sm:top-10 sm:w-48 lg:w-60`} />
      <Image src={cloud} alt="" unoptimized className={`${styles.rightCloud} absolute -right-5 top-8 h-auto w-24 opacity-60 sm:right-[5%] sm:top-5 sm:w-40 lg:w-52`} />
      <Image src={cloud} alt="" unoptimized className="absolute -bottom-5 -left-9 h-auto w-40 opacity-35 sm:left-[12%] sm:w-56" />
      <Image src={softCloud} alt="" unoptimized className="absolute -bottom-3 -right-6 h-auto w-36 opacity-60 sm:right-[3%] sm:w-64" />
    </div>
    <ScrollReveal className="relative mx-auto mb-10 max-w-xl text-center">
      <h2 id="ash-program-title" className={`${styles.serif} text-4xl sm:text-5xl`}>Program</h2>
      <p className="mt-5 leading-7">{event.date}</p>
    </ScrollReveal>
    <ol className="relative mx-auto grid max-w-3xl gap-4 sm:grid-cols-2 sm:gap-5">
      {program.map((item, index) => {
        const Icon = programIcons[index];
        return <ScrollReveal as="li" key={item.dateTime} delay={index * 0.08} className={`${styles.programCard} flex flex-col items-center justify-center rounded-2xl px-3 py-7 text-center sm:px-5 sm:py-8`}>
          <Icon size={32} strokeWidth={1.8} aria-hidden="true" className="mb-4" />
          <div className={`${styles.serif} flex flex-wrap items-center justify-center gap-x-2 text-2xl font-bold tabular-nums lg:text-3xl`}>
            <time dateTime={item.dateTime} className="whitespace-nowrap">{item.time}</time>
            {item.endTime && <><span aria-hidden="true">–</span><span className="sr-only">to</span><time dateTime={item.endDateTime} className="whitespace-nowrap">{item.endTime}</time></>}
          </div>
          <p className="mt-2 text-sm leading-6 sm:text-base">{item.activity}</p>
        </ScrollReveal>;
      })}
    </ol>
  </section>;
}

