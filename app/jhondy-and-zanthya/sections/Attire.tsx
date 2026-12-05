import { palette } from "../data/wedding";
import Reveal from "../components/Reveal";

export default function Attire() {
  return <section id="attire" aria-labelledby="jz-attire-title" className="jz-mauve-paper relative px-6 py-20 sm:py-28"><Reveal className="relative mx-auto max-w-5xl text-center"><h2 id="jz-attire-title" className="jz-heading">A little dressing up</h2><p className="mt-6 text-xl leading-8">Formal or semi-formal attire</p><div className="mx-auto mt-10 max-w-2xl"><h3 className="text-base italic">The colors of our day</h3><ul className="mt-7 grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-6">{palette.map(tone=><li key={tone.name} className="flex flex-col items-center"><span aria-hidden="true" className="jz-swatch block size-11 rounded-full sm:size-12" style={{backgroundColor:tone.color}}/><span className="mt-3 text-sm leading-6">{tone.name}</span></li>)}</ul></div><p className="mx-auto mt-10 max-w-lg text-base italic leading-8">Kindly avoid shorts, sando or sleeveless shirts, and tsinelas or flip-flops.</p><p className="jz-script mt-10 text-4xl">We can’t wait to celebrate with you.</p></Reveal></section>;
}
