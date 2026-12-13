import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { FaqItem } from '../data/agencyData';

interface FaqAccordionProps {
  items: FaqItem[];
  eyebrow?: string;
  heading?: string;
  backgroundClass?: string;
}

export function FaqAccordion({
  items,
  eyebrow = 'Frequently Asked Questions',
  heading = 'Clear Answers Before We Begin',
  backgroundClass = 'bg-[#FAF8F3]',
}: FaqAccordionProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section className={`border-t border-[#E8E4DC] ${backgroundClass} py-20 sm:py-24`}>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-medium tracking-wide text-[#777777]">{eyebrow}</p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#202020] sm:text-4xl [text-wrap:balance]">
            {heading}
          </h2>
        </div>

        <div className="mt-12 divide-y divide-[#E8E4DC] rounded-xl border border-[#E8E4DC] bg-white">
          {items.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={faq.question} className="px-6 py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#202020]"
                >
                  <span className="font-display text-base font-semibold text-[#202020]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#555555] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div id={`faq-panel-${idx}`} className="mt-3 pr-8 text-sm leading-relaxed text-[#555555]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
