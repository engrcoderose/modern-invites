import ScrollReveal from "../../../components/landing/ScrollReveal";
import Bow from "../components/Bow";
import SectionDecorations from "../components/SectionDecorations";
import { event } from "../data/event";
import styles from "../styles/invitation.module.css";

export default function TwoCelebrations() {
  return (
    <section aria-labelledby="two-celebrations-title" className={`${styles.twoCelebrations} relative isolate px-6 py-16 text-center sm:py-24`}>
      <SectionDecorations variant="ribbon" />
      <ScrollReveal className="mx-auto max-w-3xl" duration={0.85} distance={22} amount={0.08}>
      <Bow className={`${styles.bow} mx-auto mb-6 w-20`} />
      <h2 id="two-celebrations-title" className={`${styles.serif} text-4xl leading-tight sm:text-6xl`}>Christening &amp;<br /><em>5th Birthday Celebration</em></h2>
      <p className={`${styles.serif} mt-6 text-2xl italic sm:text-3xl`}>Two beautiful milestones, one special day.</p>
      <p className="mx-auto mt-5 max-w-lg text-base leading-7">Join us for the christening of <span className="font-semibold">{event.christeningName}</span> and the fifth birthday celebration of <span className="font-semibold">{event.name}</span>. We’d love to share these precious moments with you.</p>
      </ScrollReveal>
    </section>
  );
}
