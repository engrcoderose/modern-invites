import { CalendarDays } from "lucide-react";
import Reveal from "../components/Reveal";
import KeepsakeCollage from "../components/KeepsakeCollage";
import Countdown from "./Countdown";

export default function WelcomeLetter() {
  return <section aria-labelledby="jz-welcome-title" className="jz-paper jz-paper-rails relative px-6 py-20 sm:px-12 sm:py-28"><div className="relative mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-14">
    <Reveal className="mx-auto max-w-md text-center"><h2 id="jz-welcome-title" className="jz-heading">We have a day<br />to share with you.</h2><p className="mt-7 text-base italic leading-8">Together with our families, we invite you to celebrate our wedding.</p><p className="mt-5 text-base leading-8">With grateful hearts, we look forward to sharing this special day with the people we love.</p><p className="mt-7 text-sm italic">With love,</p><p className="jz-signature mt-3">Jhondy &amp;<br />Zanthya Jarnielle</p><Countdown /><a href="/jhondy-and-zanthya/calendar" className="jz-text-link mt-4 inline-flex min-h-11 items-center gap-2 text-sm"><CalendarDays size={16} aria-hidden="true" />Save our date</a></Reveal>
    <KeepsakeCollage />
  </div></section>;
}
