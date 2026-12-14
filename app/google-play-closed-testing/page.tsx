import type { Metadata } from 'next';
import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import { FaqSection } from '@/components/sections/FaqSection';
import {
  BlueprintCoverMockup,
  IllustrationFrame,
} from '@/components/ui/Illustrations';
import { JsonLd } from '@/components/ui/JsonLd';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { DEVELOPER_PACKAGES, FAQS } from '@/lib/content';
import {
  buildBreadcrumbJsonLd,
  buildServiceJsonLd,
  createPageMetadata,
} from '@/lib/seo';
import {
  CLOSED_TESTING_WHATSAPP_MESSAGE,
  getDeveloperWhatsAppUrl,
  siteConfig,
} from '@/lib/siteConfig';

export const metadata: Metadata = createPageMetadata({
  title: 'Google Play 14-Day Closed Testing Service (12 Testers)',
  description:
    'Organize Google Play 14-day closed testing with 12 real testers, dedicated WhatsApp coordination, structured feedback, and a free Post-Testing Questions Blueprint.',
  path: '/google-play-closed-testing',
  ogImage: '/images/google-play-closed-testing-testers.jpg',
  keywords: [
    'Google Play closed testing',
    'Google Play 14-day testing',
    'Google Play 12 testers',
    'find testers for Android apps',
    'closed testing coordination',
  ],
});

export default function GooglePlayClosedTestingPage() {
  const pkg = DEVELOPER_PACKAGES[0];
  const whatsapp = getDeveloperWhatsAppUrl(CLOSED_TESTING_WHATSAPP_MESSAGE);
  const closedTestingFaqs = FAQS.filter(
    (faq) => faq.category === 'closed-testing' || faq.category === 'general'
  );

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          {
            name: 'Google Play Closed Testing',
            path: '/google-play-closed-testing',
          },
        ])}
      />
      <JsonLd
        data={buildServiceJsonLd({
          name: 'Google Play 14-Day Closed Testing',
          description: pkg.summary,
          path: '/google-play-closed-testing',
          serviceType: 'Google Play Closed Testing Coordination',
          audience: 'Android Developers with Personal Google Play Accounts',
        })}
      />

      <section className="border-b border-[#E2E8F0] bg-white py-10 sm:py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs text-[#44506B]">
            <Link href="/" className="hover:text-[#0E8A4E] hover:underline">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="font-semibold text-[#14213D]">
              Google Play Closed Testing
            </span>
          </nav>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-bold text-[#0E8A4E]">
                Package A · 12 Testers · 14 Consecutive Days
              </p>
              <h1 className="mt-3 font-display text-[1.875rem] font-extrabold leading-[1.14] tracking-tight text-[#14213D] sm:text-4xl lg:text-[2.85rem]">
                Google Play 14-Day Closed Testing, Coordinated Properly.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#44506B]">
                For Android developers with eligible new personal Google Play developer accounts, organizing 12 opted-in testers across 14 consecutive days can feel overwhelming. Afrotesters handles tester recruitment coordination, dedicated WhatsApp communication, participation updates, and structured feedback collection.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <TrackedLink
                  href={whatsapp.href}
                  isExternal={whatsapp.isExternal}
                  eventName="package_cta_clicked"
                  eventLabel="closed_testing_page_whatsapp"
                  className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full bg-[#0E8A4E] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0A6E3D] sm:w-auto"
                >
                  <span>Start Closed Testing on WhatsApp</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </TrackedLink>

                <Link
                  href="/how-it-works"
                  className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center rounded-full border-2 border-[#14213D] bg-white px-6 py-3 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white sm:w-auto"
                >
                  See 6-Step Process
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <IllustrationFrame
                src="/images/google-play-closed-testing-testers.jpg"
                alt="Illustration of twelve coordinated Android testers supporting a 14-day Google Play closed testing cycle"
                width={1200}
                height={900}
                maxWidthClass="max-w-[360px] sm:max-w-[420px] lg:max-w-full"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#DCE7F3] bg-[#F0F6FC] py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#DCE7F3] bg-white p-6 sm:p-8 lg:col-span-6">
              <h2 className="font-display text-2xl font-extrabold text-[#14213D] md:text-3xl">
                What Is Included in the 14-Day Closed-Testing Service?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#44506B]">
                We do not simply hand you a list of email addresses and disappear. Our service is built around coordinated participation and meaningful feedback from Day 1 through Day 14.
              </p>
              <ul className="mt-6 space-y-3">
                {pkg.highlights.map((item) => (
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

            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-3xl border border-[#CBEBD8] bg-[#EEF9F3] p-7">
                <h2 className="font-display text-xl font-extrabold text-[#14213D]">
                  Who Needs 12 Testers for 14 Days?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#44506B]">
                  Google Play applies the 12-testers-for-14-consecutive-days closed-testing requirement to eligible new personal Google Play developer accounts (created after November 13, 2023) before they can apply for production access. Requirements vary for organization accounts and older personal accounts.
                </p>
              </div>

              <div className="rounded-3xl border border-[#F2D3E1] bg-[#FDF4F7] p-7">
                <h2 className="font-display text-xl font-extrabold text-[#14213D]">
                  Independent Google Play Evaluation
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#44506B]">
                  Google independently evaluates every production-access application based on genuine testing engagement, app quality, stability, and Google Play policy compliance. Afrotesters never guarantees production approval and never fabricates testing activity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="post-testing-blueprint"
        className="border-b border-[#D2EBDD] bg-[#EEF9F3] py-12 sm:py-16 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 rounded-3xl border border-[#CBEBD8] bg-white p-6 sm:p-10 md:p-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <BlueprintCoverMockup />
            </div>
            <div className="lg:col-span-7">
              <p className="text-sm font-bold text-[#C81E6A]">
                Free Customer Bonus
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#14213D] md:text-3xl">
                What Is Included in the Free Closed-Testing Blueprint?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#44506B]">
                Your testing doesn&apos;t end at Day 14. Every eligible customer who completes the 14-day closed-testing engagement receives our{' '}
                <strong className="font-semibold text-[#14213D]">
                  Google Play Closed Testing Post-Testing Questions Blueprint (PDF)
                </strong>{' '}
                at no extra charge.
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#44506B]">
                It provides practical preparation questions and structured guidance to help you document what your testers found, what improvements you shipped, and why your application is ready for the next step—without making guarantees about Google&apos;s independent decision.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <TrackedLink
                  href={
                    siteConfig.resources.isCustomBlueprintUrlConfigured
                      ? siteConfig.resources.closedTestingBlueprintUrl
                      : whatsapp.href
                  }
                  isExternal={
                    siteConfig.resources.isCustomBlueprintUrlConfigured
                      ? siteConfig.resources.closedTestingBlueprintUrl.startsWith('http')
                      : whatsapp.isExternal
                  }
                  eventName="blueprint_link_clicked"
                  eventLabel="closed_testing_page_blueprint"
                  className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full bg-[#0E8A4E] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0A6E3D] sm:w-auto"
                >
                  <span>
                    {siteConfig.resources.isCustomBlueprintUrlConfigured
                      ? 'Access Blueprint Resource'
                      : 'Request Closed Testing + Free Blueprint'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </TrackedLink>

                <Link
                  href="/resources/google-play-closed-testing-guide"
                  className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center rounded-full border-2 border-[#14213D] px-6 py-2.5 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white sm:w-auto"
                >
                  Read Full Closed Testing Guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        title="Google Play Closed Testing FAQs"
        subtitle="Direct answers about 12-tester coordination, 14-day timelines, feedback, and Google Play production-access readiness."
        items={closedTestingFaqs}
      />
    </>
  );
}
