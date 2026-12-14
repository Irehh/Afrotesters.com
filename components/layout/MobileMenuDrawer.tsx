'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { TrackedLink } from '@/components/ui/TrackedLink';

interface NavLinkItem {
  label: string;
  href: string;
}

interface SiteHeaderClientProps {
  navLinks: NavLinkItem[];
  ctaHref: string;
  ctaIsExternal: boolean;
}

export function MobileMenuDrawer({
  navLinks,
  ctaHref,
  ctaIsExternal,
}: SiteHeaderClientProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#CBD5E1] text-[#14213D] transition-colors hover:bg-[#EEF9F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E8A4E]"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full z-50 border-b border-[#E2E8F0] bg-white px-5 py-6 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3.5">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-1.5 text-base font-medium text-[#14213D] hover:text-[#0E8A4E]"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <TrackedLink
                href={ctaHref}
                isExternal={ctaIsExternal}
                eventName="developer_whatsapp_cta_clicked"
                eventLabel="mobile_header_get_app_tested"
                className="inline-flex w-full items-center justify-center rounded-full bg-[#0E8A4E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0A6E3D]"
              >
                Get Your App Tested
              </TrackedLink>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
