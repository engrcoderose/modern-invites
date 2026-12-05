import Image from "next/image";
import { faqs } from "../data";
import { designMedia } from "../data/design-media";

export function FaqStationery() {
  return (
    <div className="op-faq-layout flex flex-col items-center gap-7 sm:gap-9 sm:py-4">
      <div className="flex flex-col items-center gap-3">
        <h2 className="op-faq-title text-center" aria-label="The FAQs"><span className="block">The</span><span className="block">FAQS</span></h2>
        <Image src={designMedia.callaLilies} alt="" aria-hidden="true" sizes="(max-width: 640px) 80px, 95px" className="h-auto w-20 sm:w-[95px]" />
      </div>
      <dl className="w-full">
        {faqs.map((faq) => (
          <div key={faq.question} className="op-faq-item space-y-3 px-1 py-6 text-center sm:px-7">
            <dt className="op-faq-question">{faq.question}</dt>
            <dd className="text-sm leading-[1.8] sm:text-[15px]">{faq.answer}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
