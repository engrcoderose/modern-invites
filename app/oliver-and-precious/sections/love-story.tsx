import Image from "next/image";
import { StoryRibbonFrame } from "../components/story-ribbon-frame";
import { AbanikoFan } from "../components/fiesta-decor";
import { wedding } from "../data";
import locket from "../assets/design/love-story-locket-olive.webp";
import stamp from "../assets/design/love-story-stamp.webp";
import type { InvitationPage } from "./types";

export function loveStoryPage(): InvitationPage {
  return {
    id: "our-story",
    label: "Our Love Story",
    tone: "ivory",
    content: (
      <div className="op-love-story flex max-w-[660px] flex-col items-center gap-5 sm:gap-6">
        <h2 className="op-love-story-heading text-center">Our Love Story</h2>
        <div className="relative h-[94px] w-[210px] overflow-hidden" aria-hidden="true">
          <Image src={locket} alt="" fill sizes="210px" className="object-cover object-[center_35%]" />
        </div>
        <StoryRibbonFrame>
          <div className="relative flex flex-col gap-5 text-left text-[15px] leading-[1.9] text-[var(--op-ink)] sm:text-[16px]">
            {wedding.story.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="flex items-end justify-between gap-4" aria-hidden="true">
              <AbanikoFan className="mb-2 h-auto w-[82px] -rotate-12 opacity-80 sm:w-[100px]" />
              <Image src={stamp} alt="" sizes="110px" className="op-love-story-stamp h-[110px] w-[110px] min-w-0 object-contain" />
            </div>
          </div>
        </StoryRibbonFrame>
        {wedding.storyIsSample && <p className="text-[11px] italic text-[var(--op-muted)]">Sample story - To be personalized</p>}
      </div>
    ),
  };
}
