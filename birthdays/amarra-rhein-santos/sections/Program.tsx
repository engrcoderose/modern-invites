import ScrollReveal from "../../../components/landing/ScrollReveal";
import { Cake, Church, Heart, Utensils } from "lucide-react";
import SectionDecorations from "../components/SectionDecorations";
import { event } from "../data/event";
import styles from "../styles/invitation.module.css";

const programIcons = { church: Church, lunch: Utensils, birthday: Cake };

export default function Program() {
  return (
    <section id="program" aria-labelledby="program-title" className={`${styles.program} relative isolate scroll-mt-6 px-6 py-16 sm:py-24`}>
      <SectionDecorations />
      <ScrollReveal className="mx-auto max-w-3xl" duration={0.85} distance={22} amount={0.08}>
        <div className="relative mx-auto max-w-xl text-center">
          <h2 id="program-title" className={`${styles.serif} text-5xl sm:text-6xl`}>A day to celebrate</h2>
          <div className={`${styles.programOrnament} mx-auto mt-7 flex max-w-xs items-center justify-center gap-4`} aria-hidden="true"><span className="h-px flex-1" /><Heart className="h-5 w-5" strokeWidth={1.5} /><span className="h-px flex-1" /></div>
        </div>
        <ol className="mt-8 grid gap-4 md:grid-cols-3 sm:gap-5">
          {event.program.map(item => {
            const Icon = programIcons[item.icon];
            return (
            <li key={item.time} className={`${styles.programCard} flex flex-col items-center justify-center px-5 py-8 text-center sm:py-10`}>
              <Icon className="mb-3 h-8 w-8" strokeWidth={1.7} aria-hidden="true" />
              <p className={`${styles.serif} whitespace-nowrap text-3xl leading-tight`}>{item.time}</p>
              <h3 className="mt-2 text-base font-medium">{item.title}</h3>
            </li>
            );
          })}
        </ol>
        <p className="mx-auto mt-7 max-w-2xl text-center text-base leading-7">Please arrive on time or a little early so you can enjoy the celebration with us.<br className="hidden sm:block" /> We can’t wait to see you!</p>
      </ScrollReveal>
    </section>
  );
}

