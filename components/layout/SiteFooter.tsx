import Link from 'next/link';
import {
  getBusinessEmailHref,
  getDeveloperWhatsAppUrl,
  getTesterEmailHref,
  getTesterGroupUrl,
  siteConfig,
} from '@/lib/siteConfig';
import { TrackedLink } from '@/components/ui/TrackedLink';

export function SiteFooter() {
  const developerWhatsApp = getDeveloperWhatsAppUrl();
  const testerGroup = getTesterGroupUrl();
  const businessEmail = getBusinessEmailHref('App Testing Inquiry - Afrotesters');
  const testerEmail = getTesterEmailHref('Tester Community Inquiry - Afrotesters');

  return (
    <footer className="border-t border-[#1E2E52] bg-[#14213D] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-display text-xl font-extrabold tracking-tight text-white"
            >
              Afrotesters
            </Link>
            <p className="mt-3 max-w-md text-sm font-medium leading-relaxed text-[#7CE5AE]">
              {siteConfig.tagline}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
              {siteConfig.description}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-bold text-white">For Developers</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link
                  href="/google-play-closed-testing"
                  className="hover:text-[#7CE5AE] hover:underline"
                >
                  Google Play Closed Testing
                </Link>
              </li>
              <li>
                <Link
                  href="/custom-app-testing"
                  className="hover:text-[#7CE5AE] hover:underline"
                >
                  Custom App Testing
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="hover:text-[#7CE5AE] hover:underline"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="/resources/google-play-closed-testing-guide"
                  className="hover:text-[#7CE5AE] hover:underline"
                >
                  Closed Testing Guide
                </Link>
              </li>
              <li>
                <TrackedLink
                  href={developerWhatsApp.href}
                  isExternal={developerWhatsApp.isExternal}
                  eventName="developer_whatsapp_cta_clicked"
                  eventLabel="footer_developer_whatsapp"
                  className="font-semibold text-[#7CE5AE] hover:underline"
                >
                  Message Us on WhatsApp
                </TrackedLink>
              </li>
              {businessEmail.isConfigured && (
                <li>
                  <TrackedLink
                    href={businessEmail.href}
                    isExternal
                    eventName="contact_email_clicked"
                    eventLabel="footer_business_email"
                    className="hover:text-[#7CE5AE] hover:underline"
                  >
                    {businessEmail.email}
                  </TrackedLink>
                </li>
              )}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-bold text-white">For Testers</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link
                  href="/become-a-tester"
                  className="hover:text-[#7CE5AE] hover:underline"
                >
                  Become a Tester
                </Link>
              </li>
              <li>
                <TrackedLink
                  href={testerGroup.href}
                  isExternal={testerGroup.isExternal}
                  eventName="tester_group_cta_clicked"
                  eventLabel="footer_tester_group"
                  className="font-semibold text-[#F9A8D4] hover:underline"
                >
                  Join Tester Community
                </TrackedLink>
              </li>
              {testerEmail.isConfigured && (
                <li>
                  <TrackedLink
                    href={testerEmail.href}
                    isExternal
                    eventName="contact_email_clicked"
                    eventLabel="footer_tester_email"
                    className="hover:text-[#7CE5AE] hover:underline"
                  >
                    {testerEmail.email}
                  </TrackedLink>
                </li>
              )}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-bold text-white">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#7CE5AE] hover:underline"
                >
                  About Afrotesters
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#7CE5AE] hover:underline"
                >
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="/llms.txt"
                  className="hover:text-[#7CE5AE] hover:underline"
                >
                  AI Overview (llms.txt)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-xs leading-relaxed text-slate-300">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p>
              Afrotesters is an independent mobile application testing service and is not affiliated with, endorsed by, or connected to Google, Android, or Google Play.
            </p>
            <p className="whitespace-nowrap shrink-0">
              &copy; {new Date().getFullYear()} Afrotesters
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
