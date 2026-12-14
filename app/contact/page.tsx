import type { Metadata } from 'next';
import { ArrowRight, Mail, MessageCircle, Users } from 'lucide-react';
import Link from 'next/link';
import { JsonLd } from '@/components/ui/JsonLd';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';
import {
  DEFAULT_DEVELOPER_WHATSAPP_MESSAGE,
  getBusinessEmailHref,
  getDeveloperWhatsAppUrl,
  getTesterEmailHref,
  getTesterGroupUrl,
  siteConfig,
} from '@/lib/siteConfig';

export const metadata: Metadata = createPageMetadata({
  title: 'Contact Afrotesters – Developers & Testers',
  description:
    'Contact Afrotesters on WhatsApp or email to organize Google Play closed testing or custom app testing, or join our tester community channel.',
  path: '/contact',
  keywords: [
    'contact Afrotesters',
    'WhatsApp app testing service',
    'Google Play closed testing inquiry',
  ],
});

export default function ContactPage() {
  const developerWhatsApp = getDeveloperWhatsAppUrl();
  const businessEmail = getBusinessEmailHref(
    'App Testing Inquiry - Afrotesters'
  );
  const testerGroup = getTesterGroupUrl();
  const testerEmail = getTesterEmailHref(
    'Tester Recruitment Inquiry - Afrotesters'
  );

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />

      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-10 sm:py-14 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs text-[#44506B]">
            <Link href="/" className="hover:text-[#0E8A4E] hover:underline">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="font-semibold text-[#14213D]">Contact</span>
          </nav>

          <p className="mt-6 text-sm font-bold text-[#0E8A4E]">
            Direct Communication Channels
          </p>
          <h1 className="mt-2 font-display text-[1.875rem] font-extrabold leading-[1.14] tracking-tight text-[#14213D] sm:text-4xl lg:text-[2.85rem]">
            Choose the Channel That Matches Your Goal
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#44506B]">
            Afrotesters keeps communication direct and human. Please use the developer channel if you need your app tested, or the tester channel if you want to join testing opportunities.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2">
            {/* Developer Contact Card */}
            <article
              id="developer-contact"
              className="flex flex-col justify-between rounded-3xl border border-[#CBEBD8] bg-[#EEF9F3] p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center gap-2 text-sm font-bold text-[#0E8A4E]">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>For App Developers</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-[#14213D]">
                  Discuss Your App Testing Needs
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#44506B]">
                  Message us on WhatsApp to discuss Google Play 14-day closed testing or custom app testing scope, timeline, and coordination.
                </p>

                <div className="mt-5 rounded-2xl border border-[#CBEBD8] bg-white p-4">
                  <p className="text-xs font-semibold text-[#44506B]">
                    Suggested Opening Message:
                  </p>
                  <p className="mt-1.5 text-sm italic text-[#14213D]">
                    &ldquo;{DEFAULT_DEVELOPER_WHATSAPP_MESSAGE}&rdquo;
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {siteConfig.availability.hasWhatsAppBusiness ? (
                  <TrackedLink
                    href={developerWhatsApp.href}
                    isExternal
                    eventName="developer_whatsapp_cta_clicked"
                    eventLabel="contact_page_developer_whatsapp"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0E8A4E] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0A6E3D]"
                  >
                    <span>Message Afrotesters on WhatsApp</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </TrackedLink>
                ) : (
                  <div className="rounded-2xl border border-[#CBEBD8] bg-white p-4 text-xs leading-relaxed text-[#44506B]">
                    WhatsApp business number is ready to be connected via{' '}
                    <code className="font-mono text-[#14213D]">
                      NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER
                    </code>{' '}
                    in your environment configuration.
                  </div>
                )}

                {businessEmail.isConfigured && (
                  <TrackedLink
                    href={businessEmail.href}
                    isExternal
                    eventName="contact_email_clicked"
                    eventLabel="contact_page_business_email"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#14213D] bg-white px-5 py-3 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email {businessEmail.email}</span>
                  </TrackedLink>
                )}
              </div>
            </article>

            {/* Tester Contact Card */}
            <article
              id="tester-contact"
              className="flex flex-col justify-between rounded-3xl border border-[#F2D3E1] bg-[#FDF4F7] p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center gap-2 text-sm font-bold text-[#C81E6A]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>For Mobile Testers</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-[#14213D]">
                  Join the Tester Community
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#44506B]">
                  Interested in testing real mobile apps and providing honest usability feedback? Join our designated WhatsApp tester community channel.
                </p>

                <ul className="mt-5 space-y-2 text-sm text-[#44506B]">
                  <li>1. Enter the tester community invitation link.</li>
                  <li>2. Watch for upcoming Android testing briefs.</li>
                  <li>3. Follow instructions and share honest observations.</li>
                </ul>
              </div>

              <div className="mt-6 space-y-3">
                {siteConfig.availability.hasTesterGroupUrl ? (
                  <TrackedLink
                    href={testerGroup.href}
                    isExternal
                    eventName="tester_group_cta_clicked"
                    eventLabel="contact_page_tester_group"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C81E6A] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#A61757]"
                  >
                    <span>Open Tester WhatsApp Community</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </TrackedLink>
                ) : (
                  <div className="rounded-2xl border border-[#F2D3E1] bg-white p-4 text-xs leading-relaxed text-[#44506B]">
                    Tester community WhatsApp invitation link is configured via{' '}
                    <code className="font-mono text-[#14213D]">
                      NEXT_PUBLIC_WHATSAPP_TESTERS_GROUP_URL
                    </code>
                    .
                  </div>
                )}

                {testerEmail.isConfigured && (
                  <TrackedLink
                    href={testerEmail.href}
                    isExternal
                    eventName="contact_email_clicked"
                    eventLabel="contact_page_tester_email"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#14213D] bg-white px-5 py-3 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email {testerEmail.email}</span>
                  </TrackedLink>
                )}
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
