import { questions, wedding } from "../data/wedding";
import Reveal from "../components/Reveal";
import Monogram from "../components/Monogram";
import GardenScene from "../components/GardenScene";

export default function Closing() {
  return <><section aria-labelledby="jz-questions-title" className="jz-paper px-6 pb-20 pt-8 sm:pb-24"><Reveal className="mx-auto max-w-2xl"><h2 id="jz-questions-title" className="jz-script mb-7 text-center text-4xl">A few helpful details</h2>{questions.map(item=><details key={item.question} className="jz-faq border-b py-2"><summary className="cursor-pointer py-4 pr-3 text-base leading-7">{item.question}</summary><p className="pb-6 text-base leading-8">{item.answer}</p></details>)}</Reveal></section><footer className="jz-garden-footer relative isolate overflow-hidden px-6 pb-7 pt-14 text-center"><GardenScene /><div className="relative"><Monogram small /><p className="jz-signature mt-5">Jhondy &amp; Zanthya Jarnielle</p><p className="mt-4 text-sm">{wedding.dateDisplay} · Tagum City</p><p className="mx-auto mt-6 max-w-full break-words text-sm">{wedding.hashtag}</p><p className="mt-10 text-sm">Made with love by <a href="https://www.moderninvites.com" className="underline underline-offset-4">Modern Invites</a></p></div></footer></>;
}
