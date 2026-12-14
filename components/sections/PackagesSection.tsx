import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import { BlueprintCoverMockup } from '@/components/ui/Illustrations';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { DEVELOPER_PACKAGES } from '@/lib/content';
import {
  CLOSED_TESTING_WHATSAPP_MESSAGE,
  CUSTOM_TESTING_WHATSAPP_MESSAGE,
  getDeveloperWhatsAppUrl,
  siteConfig,
} from '@/lib/siteConfig';

export function PackagesSection() {
  const closedTestingPackage = DEVELOPER_PACKAGES[0];
  const customTestingPackage = DEVELOPER_PACKAGES[1];

  const closedWhatsApp = getDeveloperWhatsAppUrl(CLOSED_TESTING_WHATSAPP_MESSAGE);
  const customWhatsApp = getDeveloperWhatsAppUrl(CUSTOM_TESTING_WHATSAPP_MESSAGE);

  return (
    <section
      id="services"
      className="border-b border-[#D2EBDD] bg-[#EEF9F3] py-12 sm:py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#0E8A4E]">
            For Android &amp; Mobile App Developers
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14213D] md:text-4xl">
            Coordinated Testing Packages Built Around Your Release Stage
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#44506B]">
            Whether you are preparing an eligible new personal Google Play developer account for production access or need flexible real-user testing for a new build, Afrotesters organizes the process end to end.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-7 lg:grid-cols-12">
          {/* Package A: Google Play 14-Day Closed Testing */}
          <article className="flex flex-col justify-between rounded-3xl border border-[#CBEBD8] bg-white p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#44506B]">
                <span className="font-bold text-[#0E8A4E]">
                  Package A · {closedTestingPackage.audience}
                </span>
                <span className="font-mono font-medium text-[#14213D] tabular-nums">
                  12 Testers · 14 Days
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-extrabold text-[#14213D]">
                {closedTestingPackage.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#44506B]">
                {closedTestingPackage.summary}
              </p>

              <ul className="mt-6 space-y-3">
                {closedTestingPackage.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#14213D]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0E8A4E]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-[#E2E8F0] pt-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <TrackedLink
                  href={closedWhatsApp.href}
                  isExternal={closedWhatsApp.isExternal}
                  eventName="package_cta_clicked"
                  eventLabel="closed_testing_whatsapp"
                  className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full bg-[#0E8A4E] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0A6E3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E8A4E] sm:w-auto"
                >
                  <span>Start Closed Testing Inquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </TrackedLink>

                <Link
                  href="/google-play-closed-testing"
                  className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center rounded-full border-2 border-[#CBD5E1] px-6 py-2.5 text-sm font-bold text-[#14213D] transition-colors hover:border-[#14213D] sm:w-auto"
                >
                  View Package Details
                </Link>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#44506B]">
                {closedTestingPackage.disclaimer}
              </p>
            </div>
          </article>

          {/* Package B: Custom App Testing */}
          <article className="flex flex-col justify-between rounded-3xl border border-[#DCE7F3] bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#44506B]">
                <span className="font-bold text-[#C81E6A]">
                  Package B · {customTestingPackage.audience}
                </span>
                <span>Tailored Scope</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-extrabold text-[#14213D]">
                {customTestingPackage.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#44506B]">
                {customTestingPackage.summary}
              </p>

              <ul className="mt-6 space-y-3">
                {customTestingPackage.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#14213D]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0E8A4E]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-[#E2E8F0] pt-6">
              <div className="flex flex-col gap-3">
                <TrackedLink
                  href={customWhatsApp.href}
                  isExternal={customWhatsApp.isExternal}
                  eventName="package_cta_clicked"
                  eventLabel="custom_testing_whatsapp"
                  className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full border-2 border-[#14213D] bg-white px-6 py-3 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D]"
                >
                  <span>Discuss Your Testing Needs</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </TrackedLink>

                <Link
                  href="/custom-app-testing"
                  className="text-center text-sm font-semibold text-[#44506B] underline-offset-4 hover:text-[#0E8A4E] hover:underline"
                >
                  Explore Custom App Testing
                </Link>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#44506B]">
                {customTestingPackage.disclaimer}
              </p>
            </div>
          </article>
        </div>

        {/* Free Bonus Blueprint Banner */}
        <div
          id="post-testing-blueprint"
          className="mt-10 rounded-3xl border border-[#CBEBD8] bg-white p-6 sm:p-10"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <BlueprintCoverMockup />
            </div>

            <div className="lg:col-span-7">
              <p className="text-sm font-bold text-[#C81E6A]">
                Included Free With Eligible Closed-Testing Engagements
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-[#14213D] md:text-3xl">
                Your Testing Doesn&apos;t End at Day 14.
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#44506B]">
                Receive our free{' '}
                <strong className="font-semibold text-[#14213D]">
                  Google Play Closed Testing Post-Testing Questions Blueprint (PDF)
                </strong>{' '}
                upon successfully completing your closed-testing engagement. It helps you organize clear, accurate reflections and preparation answers before applying for production access.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <TrackedLink
                  href={
                    siteConfig.resources.isCustomBlueprintUrlConfigured
                      ? siteConfig.resources.closedTestingBlueprintUrl
                      : '/google-play-closed-testing#post-testing-blueprint'
                  }
                  isExternal={
                    siteConfig.resources.isCustomBlueprintUrlConfigured &&
                    siteConfig.resources.closedTestingBlueprintUrl.startsWith('http')
                  }
                  eventName="blueprint_link_clicked"
                  eventLabel="homepage_blueprint_cta"
                  className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full bg-[#0E8A4E] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0A6E3D] sm:w-auto"
                >
                  <span>See How the Blueprint Helps</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </TrackedLink>

                <Link
                  href="/resources/google-play-closed-testing-guide"
                  className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center rounded-full border-2 border-[#CBD5E1] px-6 py-2.5 text-sm font-bold text-[#14213D] transition-colors hover:border-[#14213D] sm:w-auto"
                >
                  Read Closed Testing Guide
                </Link>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#44506B]">
                Note: The blueprint is a practical preparation guide. Google independently evaluates every production-access application and neither Afrotesters nor the blueprint guarantees approval.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
