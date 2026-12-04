import { ArrowRight } from "lucide-react";
import Reveal from "../components/Reveal";
import StationeryFrame from "../components/StationeryFrame";
import { pending, wedding } from "../data/wedding";

const actionClass = "mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[rgb(var(--ba-olive-deep))] px-7 py-4 text-sm text-[rgb(var(--ba-ivory))] transition hover:bg-[rgb(var(--ba-accent))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[rgb(var(--ba-olive-deep))] sm:w-auto sm:min-w-56";

export default function SeatFinder() {
  return (
    <section id="seat-finder" aria-labelledby="seat-finder-title"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#636B2F] px-5 py-16 text-[rgb(var(--ba-ink))] sm:px-8 sm:py-24">
      <div className="ba-seat-finder-card ba-stationery ba-ivory-paper relative isolate mx-auto max-w-4xl px-7 py-14 text-center shadow-[0_24px_70px_-40px_#211b1480] sm:px-16 sm:py-20">
        <StationeryFrame />
        <Reveal className="relative mx-auto max-w-2xl">
          <p className="text-xs uppercase tracking-[.2em] text-[rgb(var(--ba-accent-dark))]">Reception seating</p>
          <h2 id="seat-finder-title" className="mt-5 font-imperial text-6xl leading-tight text-[rgb(var(--ba-olive-deep))] sm:text-8xl">Find your seat</h2>
          <p className="mx-auto mt-5 max-w-md text-base leading-8">Find your table and settle in for an evening of love and celebration.</p>
          {pending.seatFinderUrl ? (
            <a href={pending.seatFinderUrl} target="_blank" rel="noopener noreferrer" className={actionClass}>
              Find my seat <ArrowRight size={18} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <button type="button" disabled aria-describedby="seat-finder-availability" className={`${actionClass} cursor-default disabled:hover:bg-[rgb(var(--ba-olive-deep))]`}>
              Find my seat <ArrowRight size={18} aria-hidden="true" />
            </button>
          )}
          <p id="seat-finder-availability" className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[rgb(var(--ba-muted))]">
            {pending.seatFinderUrl ? "View your table assignment for the reception." : "Seating details coming soon."}
          </p>
          <div className="mx-auto mt-9 max-w-md border-t border-[rgb(var(--ba-line))]/35 pt-6">
            <p className="text-xs uppercase tracking-[.18em] text-[rgb(var(--ba-accent-dark))]">The reception</p>
            <p className="mt-3 font-instrumentSerif text-2xl leading-snug sm:text-3xl">{wedding.reception}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
