import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { TestingEvidenceSection } from '@/components/sections/TestingEvidenceSection';
import { JsonLd } from '@/components/ui/JsonLd';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';
import { getDeveloperWhatsAppUrl } from '@/lib/siteConfig';

export const metadata: Metadata = createPageMetadata({
  title: 'How Afrotesters Coordinates Mobile App Testing',
  description:
    'See Afrotesters’ 6-step mobile app testing workflow—from WhatsApp scoping and tester onboarding to coordinated participation updates and structured feedback.',
  path: '/how-it-works',
  keywords: [
    'how Google Play closed testing works',
    'coordinated app testing process',
    'Android tester coordination',
  ],
});

export default function HowItWorksPage() {
  const whatsapp = getDeveloperWhatsAppUrl();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'How It Works', path: '/how-it-works' },
        ])}
      />

      <section className="border-b border-[#D2EBDD] bg-[#EEF9F3] py-10 sm:py-14 md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs text-[#44506B]">
            <Link href="/" className="hover:text-[#0E8A4E] hover:underline">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="font-semibold text-[#14213D]">How It Works</span>
          </nav>

          <p className="mt-6 text-sm font-bold text-[#0E8A4E]">
            Step-by-Step Coordination
          </p>
          <h1 className="mt-2 font-display text-[1.875rem] font-extrabold leading-[1.14] tracking-tight text-[#14213D] sm:text-4xl lg:text-[2.85rem]">
            How Afrotesters Coordinates Your App Testing Cycle
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#44506B]">
            We keep the process human, transparent, and straightforward on WhatsApp—so you always know where your testing cycle stands without managing individual testers yourself.
          </p>

          <div className="mt-8 grid gap-6 rounded-3xl border border-[#CBEBD8] bg-white p-6 sm:grid-cols-2">
            <div>
              <h2 className="font-display text-base font-extrabold text-[#14213D]">
                What Afrotesters Handles
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#44506B]">
                Tester coordination, providing required tester emails, organizing the dedicated WhatsApp group, keeping participation moving, and gathering structured feedback.
              </p>
            </div>
            <div>
              <h2 className="font-display text-base font-extrabold text-[#14213D]">
                What Developers Provide
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#44506B]">
                Your Android app build, closed/internal test opt-in link, clear testing instructions, test credentials (if login is required), and timely build fixes when needed.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <TrackedLink
              href={whatsapp.href}
              isExternal={whatsapp.isExternal}
              eventName="developer_whatsapp_cta_clicked"
              eventLabel="how_it_works_hero_whatsapp"
              className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full bg-[#0E8A4E] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0A6E3D] sm:w-auto"
            >
              <span>Message Us to Plan Your Test</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
          </div>
        </div>
      </section>

      <HowItWorksSection />
      <TestingEvidenceSection />
    </>
  );
}
