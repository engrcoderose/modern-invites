import lace from "../assets/design/faq-lace-long.webp";

export function FaqTrims() {
  return (
    <div className="op-faq-trims pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {[false, true].map((bottom) => (
        <div key={String(bottom)} className={`absolute inset-x-0 h-16 sm:h-20 lg:h-24 ${bottom ? "-bottom-3 -scale-y-100" : "-top-3"}`} style={{ backgroundImage: `url(${lace.src})`, backgroundSize: "auto 100%", backgroundRepeat: "repeat-x", backgroundPosition: "center" }} />
      ))}
    </div>
  );
}
