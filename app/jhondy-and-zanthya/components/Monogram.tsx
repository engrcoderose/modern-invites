export default function Monogram({ small = false }: { small?: boolean }) {
  return <span aria-hidden="true" className={`jz-monogram relative inline-flex items-center justify-center ${small ? "h-20 w-16" : "h-28 w-24"}`}><span>J</span><span>Z</span></span>;
}
