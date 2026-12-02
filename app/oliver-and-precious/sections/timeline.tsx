import Image from "next/image";
import type { InvitationPage } from "./types";
import { timeline } from "../data/wedding";
import frame from "../assets/design/timeline-design.webp";
import header from "../assets/design/timeline-header.webp";

export function timelinePages(): InvitationPage[] {
  return [{
    id: "timeline",
    label: "Wedding Timeline",
    tone: "lavender",
    content: (
      <div className="op-timeline-scene flex flex-col items-center gap-2 sm:gap-4">
        <div className="relative w-full max-w-[540px]">
          <Image src={header} alt="" sizes="(max-width: 600px) 94vw, 540px" className="h-auto w-full" />
          <h2 className="op-timeline-title absolute inset-x-[21%] top-[62%] -translate-y-1/2 whitespace-nowrap text-center">Wedding Timeline</h2>
        </div>
        <div className="relative grid aspect-[900/1199] w-full max-w-[560px] place-items-center [container-type:inline-size]">
          <Image src={frame} alt="" fill sizes="(max-width: 600px) 94vw, 560px" className="object-fill" />
          <ol className="op-timeline-copy relative my-[35%] flex w-[66%] flex-col gap-[clamp(10px,2.5cqw,18px)] text-center">
            {timeline.map((item) => (
              <li key={item.title} className="first:mx-auto first:w-[90%] last:mx-auto last:w-[90%]">
                <p className="font-semibold tabular-nums">{item.time}</p>
                <h3 className="op-timeline-event-title">{item.title}</h3>
                <p className="mt-0.5">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    ),
  }];
}
