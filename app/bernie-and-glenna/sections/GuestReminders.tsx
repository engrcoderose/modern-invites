import Reveal from "../components/Reveal";
import { Plane } from "lucide-react";
import styles from "../styles/wedding.module.css";

const reminders = [
  { title: "RSVP", message: <>Kindly confirm your attendance on or before <time dateTime="2026-12-30">December 30, 2026</time>.</> },
  { title: "Arrival Time", message: "Please arrive at least 30 minutes before the ceremony." },
  { title: "Reception", message: "Kindly proceed to the reception venue after the ceremony." },
];

export default function GuestReminders() {
  return (
    <section id="reminders" aria-labelledby="reminders-heading" className="mx-auto max-w-6xl px-6 py-16 md:px-12 md:py-24">
      <Reveal as="h2" variant="text" id="reminders-heading" className={`${styles.sectionHeading} mb-10 text-center`}>A few gentle reminders</Reveal>
      <div className={`${styles.boardingPass} grid overflow-hidden md:grid-cols-[1fr_1fr_1fr_150px]`}>
        {reminders.map(({ title, message }, index) => (
          <Reveal as="article" key={title} variant="text" delay={index * 0.08} className={`${styles.venue} p-7 sm:p-9 md:flex md:flex-col md:justify-center md:text-center`}>
            <h3 className={`${styles.venueHeading} mb-6 text-center`}>{title}</h3>
            <p className="text-sm leading-7">{message}</p>
          </Reveal>
        ))}
        <div className={`${styles.ticketStub} flex flex-col items-center justify-center gap-5 px-6 py-8 text-center`}>
          <Plane size={25} strokeWidth={1} aria-hidden="true" />
          <p className={`${styles.ticketDate} flex gap-2 md:flex-col md:gap-0`}><span>10</span><span>JAN</span><span>2027</span></p>
          <p className="text-sm">Abuyog<br />Philippines</p>
          <span className={styles.barcode} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
