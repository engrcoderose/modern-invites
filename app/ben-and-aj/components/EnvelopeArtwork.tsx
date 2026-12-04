// Rounded flap geometry, normalized to its own frame.
const flapEdge = "M0 0 H1000 L974 264 Q969 302 939 333 L540 961 Q500 1020 460 961 L61 333 Q31 302 26 264 Z";
export function EnvelopeShapeDefinition({ id }: { id: string }) {
  return <svg aria-hidden="true" width="0" height="0" className="absolute"><defs><clipPath id={id} clipPathUnits="objectBoundingBox"><path d={flapEdge} transform="scale(.001)" /></clipPath></defs></svg>;
}
export function EnvelopeFlapLines() {
  return <svg aria-hidden="true" viewBox="0 0 1000 1000" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
    <path d={flapEdge} stroke="#2e1d19" strokeOpacity=".6" strokeWidth="3" />
    <path d={flapEdge} stroke="#c4a28c" strokeOpacity=".32" strokeWidth="2" transform="translate(0 -3)" />
  </svg>;
}
export function EnvelopeFoldLines() {
  const folds = "M0 1000 L355 481 M1000 1000 L645 481";
  return <svg aria-hidden="true" viewBox="0 0 1000 1000" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 z-20 h-full w-full" fill="none">
    <path d={folds} stroke="#2f1b16" strokeOpacity=".5" strokeWidth="2" />
    <path d={folds} stroke="#c4a28c" strokeOpacity=".36" strokeWidth="1.5" transform="translate(1.5 0)" />
  </svg>;
}

