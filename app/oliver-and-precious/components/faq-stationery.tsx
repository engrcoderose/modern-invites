import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { faqs } from "../data";
import flowers from "../assets/design/faq-flowers-white.webp";

export function FaqStationery() {
  return (
    <div className="op-faq-layout flex flex-col items-center gap-7 sm:gap-9 sm:py-4">
      <div className="flex flex-col items-center gap-3">
        <h2 className="op-faq-title text-center">Frequently Asked Questions</h2>
        <Image src={flowers} alt="" aria-hidden="true" sizes="(max-width: 640px) 100px, 120px" className="h-auto w-[100px] sm:w-[120px]" />
      </div>
      <div className="w-full">
        {faqs.map((faq) => (
          <details key={faq.question} className="op-faq-disclosure group text-center">
            <summary className="relative flex min-h-12 cursor-pointer items-center justify-center px-7 py-3">
              <span className="op-faq-question">{faq.question}</span>
              <ChevronDown size={16} aria-hidden="true" className="absolute right-1 top-1/2 -translate-y-1/2 text-[var(--op-pink-ink)] transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" />
            </summary>
            <p className="px-3 pb-5 pt-1 text-[14px] leading-[1.7] sm:px-7 sm:text-[15px]">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
