import type { Metadata } from 'next';
import { BenefitsAndAboutSection } from '@/components/sections/BenefitsAndAboutSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { PackagesSection } from '@/components/sections/PackagesSection';
import { TesterRecruitmentSection } from '@/components/sections/TesterRecruitmentSection';
import { TestingEvidenceSection } from '@/components/sections/TestingEvidenceSection';
import { JsonLd } from '@/components/ui/JsonLd';
import { buildServiceJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Afrotesters – Coordinated Mobile App Testing & Real Testers',
  description:
    'Coordinated mobile app testing, Google Play 14-day closed testing with 12 real testers, custom app testing, and structured usability feedback.',
  path: '/',
  ogImage: '/images/african-developer-testing-app.jpg',
  keywords: [
    'app testing services',
    'Google Play closed testing',
    'Google Play 14-day testing',
    'Google Play 12 testers',
    'Android app testing',
    'app testing in Nigeria',
    'find testers for Android apps',
    'custom app testing',
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={buildServiceJsonLd({
          name: 'Coordinated Mobile Application Testing',
          description:
            'Google Play 14-day closed testing coordination with 12 testers and custom mobile app testing with real tester participation and structured feedback.',
          path: '/',
          serviceType: 'Mobile Application Testing Service',
          audience: 'Android and Mobile App Developers',
        })}
      />

      <HeroSection />
      <PackagesSection />
      <HowItWorksSection />
      <TestingEvidenceSection />
      <BenefitsAndAboutSection />
      <TesterRecruitmentSection />
      <FaqSection />
    </>
  );
}
