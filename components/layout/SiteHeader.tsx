import Link from 'next/link';
import { getDeveloperWhatsAppUrl } from '@/lib/siteConfig';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { MobileMenuDrawer } from '@/components/layout/MobileMenuDrawer';

const NAV_LINKS = [
  { label: 'Closed Testing', href: '/google-play-closed-testing' },
  { label: 'Custom Testing', href: '/custom-app-testing' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Become a Tester', href: '/become-a-tester' },
  { label: 'Resources', href: '/resources/google-play-closed-testing-guide' },
];

export function SiteHeader() {
  const developerWhatsApp = getDeveloperWhatsAppUrl();

  return (
    <header className="relative sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:gap-8 sm:px-6 sm:py-4">
        <Link
          href="/"
          className="whitespace-nowrap shrink-0 font-display text-xl font-extrabold tracking-tight text-[#14213D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E8A4E]"
        >
          Afrotesters
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#44506B]"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 underline-offset-4 transition-colors hover:text-[#0E8A4E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E8A4E]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <TrackedLink
            href={developerWhatsApp.href}
            isExternal={developerWhatsApp.isExternal}
            eventName="developer_whatsapp_cta_clicked"
            eventLabel="header_get_app_tested"
            className="hidden sm:inline-flex whitespace-nowrap shrink-0 items-center justify-center rounded-full bg-[#0E8A4E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A6E3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E8A4E]"
          >
            Get Your App Tested
          </TrackedLink>

          <MobileMenuDrawer
            navLinks={NAV_LINKS}
            ctaHref={developerWhatsApp.href}
            ctaIsExternal={developerWhatsApp.isExternal}
          />
        </div>
      </div>
    </header>
  );
}
