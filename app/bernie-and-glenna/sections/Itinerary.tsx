import { Plane } from "lucide-react";
import { wedding } from "../data/wedding";
import Reveal from "../components/Reveal";
import styles from "../styles/wedding.module.css";

export default function Itinerary() {
  return <section id="itinerary" className="mx-auto max-w-6xl px-6 py-20 md:px-12 md:py-28" aria-labelledby="itinerary-heading">
    <Reveal><h2 id="itinerary-heading" className={`${styles.sectionHeading} mb-5 text-center`}>Your wedding itinerary</h2><p className="mb-12 text-center leading-7">One beautiful day. The beginning of a lifetime.</p></Reveal>
    <div className={`${styles.boardingPass} grid overflow-hidden md:grid-cols-[1fr_1fr_150px]`}>
      {wedding.venues.map((venue, index) => <Reveal as="article" delay={index * 0.12} key={venue.title} className={`${styles.venue} p-7 sm:p-9`}>
        <h3 className={`${styles.venueHeading} mb-6 text-center`}>{venue.title}</h3><p className={`${styles.time} mb-4`}>{venue.time}</p><h4 className={`${styles.venueName} mb-3`}>{venue.name}</h4><p className="mb-5 text-sm leading-7">{venue.address}</p><p className="text-sm leading-7">{venue.note}</p>
      </Reveal>)}
      <div className={`${styles.ticketStub} flex flex-col items-center justify-center gap-5 px-6 py-8 text-center`}><Plane size={25} strokeWidth={1} aria-hidden="true" /><p className={`${styles.ticketDate} flex gap-2 md:flex-col md:gap-0`}><span>10</span><span>JAN</span><span>2027</span></p><p className="text-sm">Abuyog<br />Philippines</p><span className={styles.barcode} aria-hidden="true" /></div>
    </div>
    <p className="mt-5 text-center text-sm leading-6">All times are in Philippine Standard Time (UTC+8).</p>
  </section>;
}
