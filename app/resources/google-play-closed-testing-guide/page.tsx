import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { JsonLd } from '@/components/ui/JsonLd';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { RESOURCE_ARTICLES } from '@/lib/content';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';
import {
  CLOSED_TESTING_WHATSAPP_MESSAGE,
  getDeveloperWhatsAppUrl,
} from '@/lib/siteConfig';

export const metadata: Metadata = createPageMetadata({
  title: 'Google Play Closed Testing Guide & Developer Resources',
  description:
    'A practical guide to Google Play 14-day closed testing requirements, preparing your Android build, encouraging real tester feedback, and organizing next steps.',
  path: '/resources/google-play-closed-testing-guide',
  keywords: [
    'Google Play closed testing guide',
    '12 testers 14 days Play Console',
    'prepare for Google Play production access',
    'Android closed testing checklist',
  ],
});

export default function GooglePlayClosedTestingGuidePage() {
  const whatsapp = getDeveloperWhatsAppUrl(CLOSED_TESTING_WHATSAPP_MESSAGE);
  const upcomingResources = RESOURCE_ARTICLES.filter(
    (item) => item.status === 'upcoming'
  );

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          {
            name: 'Google Play Closed Testing Guide',
            path: '/resources/google-play-closed-testing-guide',
          },
        ])}
      />

      <article className="border-b border-[#DCE7F3] bg-[#F0F6FC] py-10 sm:py-14 md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs text-[#44506B]">
            <Link href="/" className="hover:text-[#0E8A4E] hover:underline">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="font-semibold text-[#14213D]">
              Google Play Closed Testing Guide
            </span>
          </nav>

          <p className="mt-6 text-sm font-medium text-[#0E8A4E]">
            Google Play Closed Testing · Practical Guide · 6 min read
          </p>
          <h1 className="mt-2 font-display text-[1.875rem] font-extrabold leading-[1.14] tracking-tight text-[#14213D] sm:text-4xl lg:text-[2.75rem]">
            Understanding Google Play 14-Day Closed Testing Requirements
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#44506B] md:text-lg">
            If you created a new personal Google Play developer account, Google Play Console requires a closed test before you can apply for production access. This guide explains how the requirement works and how developers can prepare for meaningful testing.
          </p>
        </div>
      </article>

      <section className="border-b border-[#E2E8F0] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#14213D]">
              What Is Google Play Closed Testing?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#44506B]">
              Closed testing is a pre-production release track inside Google Play Console. It allows you to invite a specific list of testers by email address (or Google Group) to install your Android build through Google Play and test real workflows before your app is listed publicly.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#14213D]">
              Who Does the 12-Tester, 14-Day Requirement Apply To?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#44506B]">
              Google Play requires developers with eligible new personal developer accounts (created after November 13, 2023) to run a closed test with at least 12 opted-in testers continuously for at least 14 consecutive days before applying for production access. Organization accounts and older personal accounts operate under different Play Console rules.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#14213D]">
              Why Genuine Tester Participation Matters
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#44506B]">
              The purpose of closed testing is not simply hitting a number on a dashboard. Real testers uncover device-specific layout problems, confusing onboarding screens, crashes, and unclear error messages. When testers actively use your app and share observations, you gather concrete insights to improve stability and answer Play Console&apos;s post-testing questions accurately.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#14213D]">
              How to Prepare Your App Before Day 1
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-base leading-relaxed text-[#44506B]">
              <li>
                Verify that your app installs cleanly and handles first-run permissions gracefully.
              </li>
              <li>
                Prepare clear testing instructions—such as demo login credentials or key flows you want checked.
              </li>
              <li>
                Review your Play Console store listing basics, privacy policy link, and app access instructions.
              </li>
              <li>
                Keep a simple log of feedback received and updates released during the 14-day testing period.
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-[#CBEBD8] bg-[#EEF9F3] p-7">
            <h2 className="font-display text-xl font-extrabold text-[#14213D]">
              Need Help Organizing Your 14-Day Closed Test?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#44506B]">
              Afrotesters coordinates 12 real testers across 14 consecutive days with a dedicated WhatsApp group, participation updates, feedback collection, and our free Post-Testing Questions Blueprint (PDF) for eligible customers—while remembering Google independently decides all production-access applications.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <TrackedLink
                href={whatsapp.href}
                isExternal={whatsapp.isExternal}
                eventName="developer_whatsapp_cta_clicked"
                eventLabel="guide_page_whatsapp"
                className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full bg-[#0E8A4E] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0A6E3D] sm:w-auto"
              >
                <span>Organize Closed Testing</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TrackedLink>
              <Link
                href="/google-play-closed-testing"
                className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center rounded-full border-2 border-[#14213D] bg-white px-6 py-2.5 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white sm:w-auto"
              >
                View Closed Testing Package
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-extrabold text-[#14213D]">
            Upcoming Educational Guides
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#44506B]">
            Additional guides planned for Android developers and mobile product teams.
          </p>

          <div className="mt-8 divide-y divide-[#E2E8F0] rounded-3xl border border-[#E2E8F0] bg-white px-6">
            {upcomingResources.map((article) => (
              <div key={article.slug} className="py-5">
                <p className="text-xs font-medium text-[#C81E6A]">
                  {article.category} · {article.readingTime}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-[#14213D]">
                  {article.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#44506B]">
                  {article.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
