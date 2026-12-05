import GardenScene from "../components/GardenScene";

export default function ReplyInterlude() {
  return <section aria-label="Your reply is requested" className="jz-reply-interlude relative isolate flex items-center justify-center overflow-hidden px-6 py-20 sm:py-24"><GardenScene monochrome /><a href="#rsvp" className="jz-envelope relative block w-full max-w-sm" aria-label="Kindly respond, go to RSVP form"><span className="jz-envelope-back absolute" /><span className="jz-reply-card absolute flex flex-col items-center justify-start px-6 pt-8 text-center sm:pt-9"><span className="jz-script block text-4xl sm:text-5xl">Kindly respond</span></span><span className="jz-envelope-front absolute inset-x-0 bottom-0 flex flex-col items-center justify-end pb-8"><span className="jz-script block text-4xl">J &amp; Z</span><span className="mt-2 text-sm">Open RSVP</span></span></a></section>;
}
