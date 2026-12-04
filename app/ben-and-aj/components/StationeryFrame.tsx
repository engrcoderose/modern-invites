/** Fine engraved corners and a double rule, like a printed invitation border. */
export default function StationeryFrame() {
  return <div aria-hidden="true" className="ba-stationery-frame pointer-events-none absolute inset-3 sm:inset-5">
    {["left-0 top-0", "right-0 top-0 rotate-90", "bottom-0 right-0 rotate-180", "bottom-0 left-0 -rotate-90"].map(position => (
      <svg key={position} viewBox="0 0 80 80" fill="none" className={`absolute h-14 w-14 sm:h-20 sm:w-20 ${position}`}>
        <path d="M3 77 V17 Q3 3 17 3 H77 M9 77 V23 Q9 9 23 9 H77" />
        <path d="M15 52 C26 43 15 25 24 20 C33 15 45 28 52 15 M17 38 C33 41 42 33 38 17 M25 26 C29 16 42 19 39 26 C37 33 25 33 25 26 Z" />
        <path d="M4 62 L9 57 L14 62 L9 67 Z M62 4 L67 9 L62 14 L57 9 Z" />
      </svg>
    ))}
  </div>;
}
