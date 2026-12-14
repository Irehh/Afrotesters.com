import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { DEVELOPER_JOURNEY_STEPS } from '@/lib/content';
import { getDeveloperWhatsAppUrl } from '@/lib/siteConfig';
import { TrackedLink } from '@/components/ui/TrackedLink';

export function HowItWorksSection() {
  const developerWhatsApp = getDeveloperWhatsAppUrl();

  return (
    <section
      id="how-it-works"
      className="border-b border-[#E2E8F0] bg-white py-12 sm:py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-[#C81E6A]">
            How Afrotesters Coordinates Testing
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14213D] md:text-4xl">
            Six Clear Steps From First Message to Actionable Feedback
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#44506B]">
            No confusing dashboards or fragmented messages. Here is how your app moves smoothly through a coordinated Afrotesters testing cycle.
          </p>
        </div>

        {/* Connected Berry-Magenta Stepper matching MyTutor & attached reference */}
        <div className="relative mx-auto mt-12 max-w-2xl">
          <ol className="relative space-y-6">
            {DEVELOPER_JOURNEY_STEPS.map((step, index) => {
              const isLast = index === DEVELOPER_JOURNEY_STEPS.length - 1;
              return (
                <li key={step.stepNumber} className="relative flex gap-5 sm:gap-7">
                  <div className="relative flex flex-col items-center">
                    <div
                      className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C81E6A] font-display text-sm font-bold text-white ring-4 ring-white"
                      aria-hidden="true"
                    >
                      {step.stepNumber}
                    </div>
                    {!isLast && (
                      <div
                        className="mt-1.5 w-0.5 flex-1 bg-[#F0B6D0]"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div className="flex-1 pb-6">
                    <h3 className="font-display text-lg font-extrabold text-[#14213D] sm:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-base leading-relaxed text-[#44506B]">
                      {step.description}
                    </p>
                    <p className="mt-1.5 text-xs font-semibold text-[#0E8A4E]">
                      {step.detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
          <TrackedLink
            href={developerWhatsApp.href}
            isExternal={developerWhatsApp.isExternal}
            eventName="developer_whatsapp_cta_clicked"
            eventLabel="stepper_start_on_whatsapp"
            className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full bg-[#0E8A4E] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0A6E3D] sm:w-auto"
          >
            <span>Start Step 1 on WhatsApp</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </TrackedLink>

          <Link
            href="/how-it-works"
            className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center rounded-full border-2 border-[#14213D] bg-white px-7 py-3 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white sm:w-auto"
          >
            See Full Process Guide
          </Link>
        </div>
      </div>
    </section>
  );
}
