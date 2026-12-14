export type AnalyticsEventName =
  | 'developer_whatsapp_cta_clicked'
  | 'tester_group_cta_clicked'
  | 'package_cta_clicked'
  | 'blueprint_link_clicked'
  | 'faq_interaction'
  | 'contact_email_clicked';

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
  detail: string;
}

export interface ServicePackage {
  id: 'closed-testing' | 'custom-testing';
  title: string;
  subtitle: string;
  audience: string;
  summary: string;
  highlights: string[];
  ctaLabel: string;
  href: string;
  disclaimer: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'closed-testing' | 'custom-testing' | 'testers';
}

export interface ResourceArticleMeta {
  slug: string;
  title: string;
  summary: string;
  category: string;
  readingTime: string;
  status: 'published' | 'upcoming';
  href?: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}
