import { families, wedding } from "../data/wedding";
import Reveal from "../components/Reveal";

export default function Families() {
  return <section id="families" aria-labelledby="jz-family-title" className="jz-mauve-paper jz-paper-rails relative px-6 py-20 sm:py-28"><Reveal className="relative mx-auto max-w-4xl text-center">
    <h2 id="jz-family-title" className="jz-heading">Together with our families</h2>
    <p className="mx-auto mt-6 max-w-xl text-base leading-8">With grateful hearts, we celebrate the love that brought us here and the families who walk beside us.</p>
    <div className="mt-10 grid gap-5 sm:grid-cols-2"><p className="jz-serif text-xl">{wedding.groom}</p><p className="jz-serif text-xl">{wedding.bride}</p></div>
    <div className="jz-family-rule mt-10 grid gap-10 border-t pt-10 sm:grid-cols-2">{families.map((family) => <div key={family.role}>
      <h3 className="mb-4 text-sm">{family.role}</h3>{family.names.map((name) => <p key={name} className="jz-serif mt-3 text-xl leading-8">{name}{family.inMemory === name && <span className="mt-1 block text-sm italic">In loving memory</span>}</p>)}
    </div>)}</div>
  </Reveal></section>;
}
