'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { FaqItem } from '@/types';
import { trackEvent } from '@/lib/analytics';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggleItem = (item: FaqItem) => {
    const nextOpen = openId === item.id ? null : item.id;
    setOpenId(nextOpen);
    trackEvent('faq_interaction', {
      questionId: item.id,
      action: nextOpen ? 'expand' : 'collapse',
    });
  };

  return (
    <div className="divide-y divide-[#E2E8F0] rounded-3xl border border-[#E2E8F0] bg-white px-5 sm:px-8">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-1">
            <h3 className="text-base font-bold text-[#14213D] md:text-lg">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                id={`faq-trigger-${item.id}`}
                onClick={() => toggleItem(item)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#0E8A4E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E8A4E]"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#0E8A4E] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={`faq-panel-${item.id}`}
              role="region"
              aria-labelledby={`faq-trigger-${item.id}`}
              className={isOpen ? 'block pb-5 pr-4 sm:pr-8' : 'hidden'}
            >
              <p className="text-base leading-relaxed text-[#44506B]">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
