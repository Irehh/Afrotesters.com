import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { JsonLd } from '@/components/ui/JsonLd';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { THREE_PILLARS } from '@/lib/content';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';
import { getDeveloperWhatsAppUrl, siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = createPageMetadata({
  title: 'About Afrotesters – Our Mission & Testing Philosophy',
  description:
    'Learn how Afrotesters makes mobile app testing more organized, human, and productive through coordinated testing, real tester participation, and meaningful feedback.',
  path: '/about',
  keywords: [
    'about Afrotesters',
    'app testing services Nigeria',
    'real user mobile testing',
  ],
});

export default function AboutPage() {
  const whatsapp = getDeveloperWhatsAppUrl();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About Afrotesters', path: '/about' },
        ])}
      />

      <section className="border-b border-[#DCE7F3] bg-[#F0F6FC] py-10 sm:py-14 md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs text-[#44506B]">
            <Link href="/" className="hover:text-[#0E8A4E] hover:underline">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="font-semibold text-[#14213D]">
              About Afrotesters
            </span>
          </nav>

          <p className="mt-6 text-sm font-bold text-[#0E8A4E]">
            About Afrotesters
          </p>
          <h1 className="mt-2 font-display text-[1.875rem] font-extrabold leading-[1.14] tracking-tight text-[#14213D] sm:text-4xl lg:text-[2.85rem]">
            Making App Testing More Organized, Human and Productive.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#44506B] md:text-lg">
            {siteConfig.description}
          </p>
        </div>
      </section>

      <section className="border-b border-[#E2E8F0] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#14213D]">
              What Is Afrotesters?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#44506B]">
              Many mobile developers—especially solo builders and small product teams—spend months building an application only to stall when they need genuine, organized testing before launch. Finding twelve or more dependable people, explaining how to opt in, keeping everyone engaged for two weeks, and collecting useful notes is a heavy coordination task.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#44506B]">
              Afrotesters solves that coordination gap. We are not a marketplace selling raw lists of email addresses, and we never encourage fake participation. Instead, we coordinate real people testing real builds while keeping communication simple through WhatsApp.
            </p>
          </div>

          <div className="border-t border-[#E2E8F0] pt-10">
            <h2 className="font-display text-2xl font-extrabold text-[#14213D]">
              Our Three Testing Pillars
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {THREE_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="rounded-2xl border border-[#DCE7F3] bg-[#F8FAFC] p-5"
                >
                  <p className="font-mono text-xs font-semibold text-[#C81E6A]">
                    {pillar.number}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#14213D]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#44506B]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#CBEBD8] bg-[#EEF9F3] p-7">
            <h2 className="font-display text-xl font-extrabold text-[#14213D]">
              Independence &amp; Transparency Notice
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#44506B]">
              Afrotesters is an independent mobile application testing service and is not affiliated with, sponsored by, or endorsed by Google, Android, or Google Play. Google Play Console policies and production-access decisions are evaluated independently by Google.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href={whatsapp.href}
              isExternal={whatsapp.isExternal}
              eventName="developer_whatsapp_cta_clicked"
              eventLabel="about_page_whatsapp"
              className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full bg-[#0E8A4E] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0A6E3D] sm:w-auto"
            >
              <span>Discuss Your App With Us</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
            <Link
              href="/become-a-tester"
              className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center rounded-full border-2 border-[#14213D] px-6 py-3 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white sm:w-auto"
            >
              Interested in Testing Apps?
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
