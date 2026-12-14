import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { JsonLd } from '@/components/ui/JsonLd';
import { FAQS } from '@/lib/content';
import { buildFaqJsonLd } from '@/lib/seo';

interface FaqSectionProps {
  title?: string;
  subtitle?: string;
  items?: typeof FAQS;
}

export function FaqSection({
  title = 'Frequently Asked Questions',
  subtitle = 'Clear answers for Android developers organizing closed or custom testing and testers looking to participate.',
  items = FAQS,
}: FaqSectionProps) {
  return (
    <section id="faq" className="bg-[#F8FAFC] py-12 sm:py-16 md:py-24">
      <JsonLd data={buildFaqJsonLd(items)} />

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#0E8A4E]">
            Questions &amp; Answers
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14213D] md:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#44506B]">
            {subtitle}
          </p>
        </div>

        <div className="mt-8 sm:mt-10">
          <FaqAccordion items={items} />
        </div>
      </div>
    </section>
  );
}
