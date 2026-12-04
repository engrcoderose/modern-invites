import { wedding } from "../data/invitation";
import Reveal from "./Reveal";

export default function StoryNarrative() {
  return <div className="space-y-4 text-left text-base leading-7 text-[rgb(var(--ba-muted))] lg:text-[15px] lg:leading-6">
    {wedding.story.chapters[0].paragraphs.map((paragraph, index) => (
      <Reveal key={paragraph} y={16} delay={index * 0.1}><p>{paragraph}</p></Reveal>
    ))}
  </div>;
}
