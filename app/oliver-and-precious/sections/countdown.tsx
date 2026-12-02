import Image from "next/image";
import { Countdown } from "../components/countdown";
import { designMedia } from "../data/design-media";
import type { InvitationPage } from "./types";

export function countdownPage(): InvitationPage {
  return {
    id: "save-the-date",
    label: "Wedding Countdown",
    tone: "lace",
    content: (
      <div className="op-countdown-scene">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <Image src={designMedia.countdownTexture} alt="" fill sizes="100vw" className="object-cover opacity-[0.22]" />
        </div>
        <div className="op-countdown-frame relative z-[1] mx-auto w-full max-w-[920px]">
          <Image src={designMedia.countdownPlaque} alt="" sizes="(max-width: 700px) 94vw, 920px" className="block h-auto w-full" />
          <div className="op-countdown-copy absolute inset-x-[9%] top-1/2 flex -translate-y-1/2 flex-col items-center gap-2 sm:gap-3">
            <h2 className="op-countdown-heading text-center">Counting Down to forever</h2>
            <Countdown />
          </div>
        </div>
      </div>
    ),
  };
}
