import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { JsonLd } from '@/components/ui/JsonLd';
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from '@/lib/seo';
import { siteConfig } from '@/lib/siteConfig';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: 'Afrotesters – Coordinated Mobile App Testing & Real Testers',
    template: '%s | Afrotesters',
  },
  description: siteConfig.description,
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
  },
  openGraph: {
    type: 'website',
    siteName: siteConfig.brandName,
    locale: 'en_US',
    title: 'Afrotesters – Coordinated Mobile App Testing & Real Testers',
    description: siteConfig.description,
    images: [
      {
        url: '/images/african-developer-testing-app.jpg',
        width: 1200,
        height: 900,
        alt: 'African mobile developer testing an Android application build',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Afrotesters – Coordinated Mobile App Testing & Real Testers',
    description: siteConfig.description,
    images: ['/images/african-developer-testing-app.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-[#14213D]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#0E8A4E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <JsonLd data={buildOrganizationJsonLd()} />
        <JsonLd data={buildWebSiteJsonLd()} />

        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
