import Image from "next/image";
import type { InvitationPage } from "./types";
import { timeline } from "../data/wedding";
import frame from "../assets/design/timeline-design.webp";
import header from "../assets/design/timeline-bow-plaque.webp";
import pinkCallaLilies from "../assets/design/timeline-pink-calla-lilies.webp";

export function timelinePages(): InvitationPage[] {
  return [{
    id: "timeline",
    label: "Wedding Timeline",
    tone: "lavender",
    content: (
      <div className="op-timeline-scene flex flex-col items-center gap-2 sm:gap-4">
        <div className="relative w-full max-w-[540px]">
          <Image src={header} alt="" sizes="(max-width: 600px) 94vw, 540px" className="h-auto w-full" />
          <Image src={pinkCallaLilies} alt="" sizes="(max-width: 600px) 17vw, 100px" className="pointer-events-none absolute left-[3%] top-[8%] h-auto w-[18%] -rotate-[18deg]" />
          <Image src={pinkCallaLilies} alt="" sizes="(max-width: 600px) 17vw, 100px" className="pointer-events-none absolute right-[3%] top-[8%] h-auto w-[18%] rotate-[18deg] -scale-x-100" />
          <h2 className="op-timeline-title absolute inset-x-[21%] top-[62%] -translate-y-1/2 whitespace-nowrap text-center">Wedding Timeline</h2>
        </div>
        <div className="relative grid aspect-[900/1199] w-full max-w-[560px] place-items-center [container-type:inline-size]">
          <Image src={frame} alt="" fill sizes="(max-width: 600px) 94vw, 560px" className="object-fill" />
          <ol className="op-timeline-copy relative my-[30%] flex w-[66%] flex-col gap-[clamp(16px,5cqw,28px)] text-center">
            {timeline.map((item) => (
              <li key={item.title} className="first:mx-auto first:w-[90%] last:mx-auto last:w-[90%]">
                <p className="font-semibold tabular-nums">{item.time}</p>
                <h3 className="op-timeline-event-title">{item.title}</h3>
              </li>
            ))}
          </ol>
        </div>
      </div>
    ),
  }];
}
