import type { Metadata } from 'next';
import type { BreadcrumbItem, FaqItem } from '@/types';
import { siteConfig } from './siteConfig';

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = '/images/african-developer-testing-app.jpg',
}: PageMetadataInput): Metadata {
  const canonicalPath = path === '/' ? '/' : path.replace(/\/+$/, '');
  const fullUrl =
    canonicalPath === '/'
      ? siteConfig.siteUrl
      : `${siteConfig.siteUrl}${canonicalPath}`;

  const imageUrl = ogImage.startsWith('http')
    ? ogImage
    : `${siteConfig.siteUrl}${ogImage}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalPath,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-snippet': -1,
        'max-image-preview': 'large',
        'max-video-preview': -1,
      },
    },
    openGraph: {
      type: 'website',
      url: fullUrl,
      title,
      description,
      siteName: siteConfig.brandName,
      locale: 'en_US',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 900,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function buildOrganizationJsonLd() {
  const contactPoints: Array<Record<string, string | string[]>> = [];

  if (siteConfig.contact.businessEmail) {
    contactPoints.push({
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: siteConfig.contact.businessEmail,
      availableLanguage: ['English'],
    });
  }

  if (siteConfig.contact.testerRecruitmentEmail) {
    contactPoints.push({
      '@type': 'ContactPoint',
      contactType: 'tester community recruitment',
      email: siteConfig.contact.testerRecruitmentEmail,
      availableLanguage: ['English'],
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/icon.svg`,
    description: siteConfig.description,
    areaServed: [
      {
        '@type': 'Country',
        name: 'Nigeria',
      },
      {
        '@type': 'Place',
        name: 'Global',
      },
    ],
    ...(contactPoints.length > 0 ? { contactPoint: contactPoints } : {}),
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
    description: siteConfig.description,
  };
}

export function buildServiceJsonLd({
  name,
  description,
  path,
  serviceType,
  audience,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  audience: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType,
    url: `${siteConfig.siteUrl}${path}`,
    provider: {
      '@type': 'Organization',
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
    areaServed: {
      '@type': 'Place',
      name: siteConfig.serviceArea,
    },
    audience: {
      '@type': 'Audience',
      audienceType: audience,
    },
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item:
        item.path === '/'
          ? siteConfig.siteUrl
          : `${siteConfig.siteUrl}${item.path}`,
    })),
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
