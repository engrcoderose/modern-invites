import { Church, MapPin } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import { event, godparents } from "../data/event";
import styles from "../styles/invitation.module.css";
import Program from "./Program";

export default function Celebration() {
  return <>
    <section id="details" className="scroll-mt-6 px-6 py-16 sm:py-24">
      <ScrollReveal className="mx-auto mb-10 max-w-xl text-center"><h2 className={`${styles.serif} text-4xl sm:text-5xl`}>A day of faith & love</h2><p className="mt-5 leading-7">Be part of this beautiful beginning as Ash Reyden receives the blessing of baptism.</p></ScrollReveal>
      <ScrollReveal amount={0.08} className="mx-auto grid max-w-5xl border-y border-[#b7cde0] md:grid-cols-2">
        <article className="px-4 py-10 text-center sm:px-10">
          <Church size={42} strokeWidth={1.2} aria-hidden="true" className="mx-auto mb-5" />
          <h3 className={`${styles.serif} text-2xl italic`}>The christening</h3>
          <p className={`${styles.serif} mx-auto my-5 max-w-xs text-3xl`}>{event.church}</p>
          <p className="leading-8">Sunday, {event.date}<br /><strong>{event.time}</strong></p>
          <a href={event.churchMap} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 py-2 text-sm text-[#346eaa] underline underline-offset-4 hover:text-[#245d7d]">
            <MapPin size={16} aria-hidden="true" />View Map<span className="sr-only"> for the church</span>
          </a>
        </article>
        <article className="border-t border-[#b7cde0] px-4 py-10 text-center sm:px-10 md:border-l md:border-t-0">
          <MapPin size={42} strokeWidth={1.2} aria-hidden="true" className="mx-auto mb-5" />
          <h3 className={`${styles.serif} text-2xl italic`}>The reception</h3>
          <p className={`${styles.serif} my-5 text-3xl`}>{event.reception}</p>
          <p className="leading-8">{event.receptionAddress}<br />Celebrate with us at the reception.</p>
          <a href={event.receptionMap} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 py-2 text-sm text-[#346eaa] underline underline-offset-4 hover:text-[#245d7d]">
            <MapPin size={16} aria-hidden="true" />View Map<span className="sr-only"> for the reception</span>
          </a>
        </article>
      </ScrollReveal>
    </section>
    <Program />
    <section id="godparents" className="scroll-mt-6 bg-[#dfedf8] px-6 py-16 sm:py-24">
      <ScrollReveal className="mx-auto mb-12 max-w-xl text-center"><h2 className={`${styles.serif} text-4xl sm:text-5xl`}>Our loving godparents</h2><p className="mt-5 leading-7">To help guide little steps, share in the joy, and surround Ash Reyden with love.</p></ScrollReveal>
      <div className="mx-auto grid max-w-4xl gap-10 text-center sm:grid-cols-2 sm:gap-16">
        {godparents.map((group, index) => <ScrollReveal direction="fade" amount={0.04} delay={index * 0.08} key={group.title}><h3 className={`${styles.serif} mb-4 border-b border-[#a4bfd4] pb-4 text-3xl italic`}>{group.title}</h3><ul>{group.names.map(name => <li className={`${styles.serif} border-b border-[#c4d8e8] py-3 text-[1.4rem] leading-snug`} key={name}>{name}</li>)}</ul></ScrollReveal>)}
      </div>
    </section>
  </>;
}
