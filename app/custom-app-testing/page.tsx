import type { Metadata } from 'next';
import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import { IllustrationFrame } from '@/components/ui/Illustrations';
import { JsonLd } from '@/components/ui/JsonLd';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { DEVELOPER_PACKAGES } from '@/lib/content';
import {
  buildBreadcrumbJsonLd,
  buildServiceJsonLd,
  createPageMetadata,
} from '@/lib/seo';
import {
  CUSTOM_TESTING_WHATSAPP_MESSAGE,
  getDeveloperWhatsAppUrl,
} from '@/lib/siteConfig';

export const metadata: Metadata = createPageMetadata({
  title: 'Custom Mobile App Testing Services',
  description:
    'Flexible mobile app testing tailored to your release goals—custom tester counts, functional checks, usability feedback, and coordinated bug reporting.',
  path: '/custom-app-testing',
  ogImage: '/images/african-mobile-app-usability-testing.jpg',
  keywords: [
    'custom app testing',
    'mobile app usability testing',
    'Android functional testing',
    'real user app testing',
    'app testing feedback service',
  ],
});

const USE_CASES = [
  {
    title: 'Pre-Launch Usability & Onboarding Checks',
    description:
      'Watch where first-time mobile users hesitate, misunderstand labels, or drop off before public marketing.',
    bg: 'bg-[#EEF9F3] border-[#CBEBD8]',
  },
  {
    title: 'Feature-Specific Functional Testing',
    description:
      'Focus testers on specific flows such as sign-up, checkout, payments, notifications, or offline sync across diverse Android devices.',
    bg: 'bg-[#F0F6FC] border-[#DCE7F3]',
  },
  {
    title: 'Major Update Regression & Stability',
    description:
      'Verify a redesigned release or major version bump with real participants before rolling out to 100% of users.',
    bg: 'bg-[#FDF4F7] border-[#F2D3E1]',
  },
  {
    title: 'Tailored Tester Counts & Durations',
    description:
      'Scale participant numbers and testing windows to match your sprint timeline instead of forcing a rigid template.',
    bg: 'bg-[#F8FAFC] border-[#E2E8F0]',
  },
];

export default function CustomAppTestingPage() {
  const pkg = DEVELOPER_PACKAGES[1];
  const whatsapp = getDeveloperWhatsAppUrl(CUSTOM_TESTING_WHATSAPP_MESSAGE);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Custom App Testing', path: '/custom-app-testing' },
        ])}
      />
      <JsonLd
        data={buildServiceJsonLd({
          name: 'Custom Mobile App Testing',
          description: pkg.summary,
          path: '/custom-app-testing',
          serviceType: 'Custom Mobile Application Testing & Usability Feedback',
          audience: 'Mobile App Developers and Product Teams',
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
              Custom App Testing
            </span>
          </nav>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-bold text-[#C81E6A]">
                Package B · Flexible Scope &amp; Real User Observations
              </p>
              <h1 className="mt-3 font-display text-[1.875rem] font-extrabold leading-[1.14] tracking-tight text-[#14213D] sm:text-4xl lg:text-[2.85rem]">
                Custom App Testing Tailored to Your Product Goals.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#44506B]">
                When your app needs targeted usability checks, functional verification, or a custom tester group size outside standard Google Play closed testing, Afrotesters builds a coordinated testing arrangement around your exact priorities.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <TrackedLink
                  href={whatsapp.href}
                  isExternal={whatsapp.isExternal}
                  eventName="package_cta_clicked"
                  eventLabel="custom_testing_page_whatsapp"
                  className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full bg-[#0E8A4E] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0A6E3D] sm:w-auto"
                >
                  <span>Discuss Your Testing Needs</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </TrackedLink>

                <Link
                  href="/google-play-closed-testing"
                  className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center rounded-full border-2 border-[#14213D] bg-white px-6 py-3 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white sm:w-auto"
                >
                  Need 14-Day Closed Testing?
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <IllustrationFrame
                src="/images/african-mobile-app-usability-testing.jpg"
                alt="African mobile app builder and testers reviewing an Android application on smartphones"
                width={1200}
                height={900}
                maxWidthClass="max-w-[380px] sm:max-w-[440px] lg:max-w-full"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#DCE7F3] bg-[#F0F6FC] py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#DCE7F3] bg-white p-6 sm:p-8 lg:col-span-5">
              <h2 className="font-display text-2xl font-extrabold text-[#14213D] md:text-3xl">
                What Can Be Included in a Custom Engagement
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#44506B]">
                Pricing and scope depend directly on your testing goals, tester quantity, and duration. We agree on expectations upfront before starting.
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

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {USE_CASES.map((useCase) => (
                <div
                  key={useCase.title}
                  className={`rounded-3xl border p-6 ${useCase.bg}`}
                >
                  <h3 className="font-display text-lg font-extrabold text-[#14213D]">
                    {useCase.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#44506B]">
                    {useCase.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
