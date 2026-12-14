import type { Metadata } from 'next';
import { ArrowRight, Check, Mail } from 'lucide-react';
import Link from 'next/link';
import { IllustrationFrame } from '@/components/ui/Illustrations';
import { JsonLd } from '@/components/ui/JsonLd';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { TESTER_STEPS } from '@/lib/content';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';
import {
  getTesterEmailHref,
  getTesterGroupUrl,
  siteConfig,
} from '@/lib/siteConfig';

export const metadata: Metadata = createPageMetadata({
  title: 'Become an Afrotesters Mobile App Tester',
  description:
    'Join the Afrotesters WhatsApp tester community to test real mobile apps, follow structured testing instructions, and share honest usability feedback.',
  path: '/become-a-tester',
  ogImage: '/images/african-testers-collaborating.jpg',
  keywords: [
    'mobile application testers',
    'become an Android app tester',
    'app testing community',
    'Afrotesters testers',
  ],
});

const TESTER_EXPECTATIONS = [
  'Use a real Android smartphone with an active Google Play account',
  'Follow project-specific instructions carefully and respectfully',
  'Test apps genuinely rather than installing and forgetting them',
  'Provide clear, honest feedback on usability, bugs, and clarity',
  'Respect developer confidentiality for unreleased builds and features',
];

export default function BecomeATesterPage() {
  const testerGroup = getTesterGroupUrl();
  const testerEmail = getTesterEmailHref('Tester Community Interest - Afrotesters');

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Become a Tester', path: '/become-a-tester' },
        ])}
      />

      <section className="border-b border-[#F2D3E1] bg-[#FDF4F7] py-10 sm:py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs text-[#44506B]">
            <Link href="/" className="hover:text-[#C81E6A] hover:underline">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="font-semibold text-[#14213D]">
              Become a Tester
            </span>
          </nav>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-bold text-[#C81E6A]">
                Tester Community Pathway
              </p>
              <h1 className="mt-3 font-display text-[1.875rem] font-extrabold leading-[1.14] tracking-tight text-[#14213D] sm:text-4xl lg:text-[2.85rem]">
                Your Next App Testing Opportunity Starts Here.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#44506B]">
                Join the Afrotesters community and participate in real application testing. Help developers improve their apps through genuine participation, honest feedback, and useful real-device observations.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <TrackedLink
                  href={testerGroup.href}
                  isExternal={testerGroup.isExternal}
                  eventName="tester_group_cta_clicked"
                  eventLabel="become_tester_page_join"
                  className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full bg-[#C81E6A] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#A61757] sm:w-auto"
                >
                  <span>Join the Tester Community</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </TrackedLink>

                {testerEmail.isConfigured && (
                  <TrackedLink
                    href={testerEmail.href}
                    isExternal
                    eventName="contact_email_clicked"
                    eventLabel="become_tester_page_email"
                    className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full border-2 border-[#14213D] bg-white px-6 py-3 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white sm:w-auto"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Tester Team</span>
                  </TrackedLink>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <IllustrationFrame
                src="/images/african-testers-collaborating.jpg"
                alt="African mobile app testers collaborating around smartphones and taking usability notes"
                width={1200}
                height={900}
                maxWidthClass="max-w-[380px] sm:max-w-[440px] lg:max-w-full"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="tester-channels"
        className="border-b border-[#E2E8F0] bg-white py-12 sm:py-16 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-extrabold text-[#14213D] md:text-3xl">
                How Participating as a Tester Works
              </h2>
              <ol className="mt-6 space-y-5">
                {TESTER_STEPS.map((step) => (
                  <li key={step.stepNumber} className="flex items-start gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C81E6A] font-mono text-xs font-bold text-white tabular-nums">
                      {step.stepNumber}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#14213D]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#44506B]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-3xl border border-[#CBEBD8] bg-[#EEF9F3] p-7">
                <h2 className="font-display text-xl font-extrabold text-[#14213D]">
                  What Makes a Reliable Afrotesters Tester
                </h2>
                <ul className="mt-4 space-y-3">
                  {TESTER_EXPECTATIONS.map((item) => (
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

              <div className="rounded-3xl border border-[#DCE7F3] bg-[#F0F6FC] p-7">
                <h2 className="font-display text-xl font-extrabold text-[#14213D]">
                  Community Invitation &amp; Project Terms
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#44506B]">
                  Participation details, project duration, and any project-specific arrangements are shared transparently inside the designated WhatsApp tester community before you opt into a test.
                </p>
                {!siteConfig.availability.hasTesterGroupUrl && (
                  <p className="mt-3 text-xs leading-relaxed text-[#44506B]">
                    Direct WhatsApp group invitation link is managed via environment configuration (`NEXT_PUBLIC_WHATSAPP_TESTERS_GROUP_URL`). Check back or reach out via our Contact page once published.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
