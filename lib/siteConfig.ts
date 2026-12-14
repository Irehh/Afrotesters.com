const DEFAULT_SITE_URL = 'https://afrotesters.com';

export const DEFAULT_DEVELOPER_WHATSAPP_MESSAGE =
  'Hello Afrotesters. I am interested in your app testing services. I would like to discuss my application and testing requirements.';

export const CLOSED_TESTING_WHATSAPP_MESSAGE =
  'Hello Afrotesters. I would like to organize the Google Play 14-Day Closed Testing package for my Android application.';

export const CUSTOM_TESTING_WHATSAPP_MESSAGE =
  'Hello Afrotesters. I would like to discuss custom app testing requirements for my mobile application.';

function normalizeSiteUrl(rawUrl?: string): string {
  const candidate = (rawUrl || '').trim();
  if (!candidate) {
    return DEFAULT_SITE_URL;
  }
  try {
    const parsed = new URL(candidate.startsWith('http') ? candidate : `https://${candidate}`);
    return parsed.toString().replace(/\/+$/, '');
  } catch {
    return DEFAULT_SITE_URL;
  }
}

function sanitizePhoneNumber(rawNumber?: string): string {
  const digits = (rawNumber || '').replace(/[^\d]/g, '');
  return digits.length >= 7 ? digits : '';
}

function sanitizeHttpUrl(rawUrl?: string): string {
  const value = (rawUrl || '').trim();
  if (!value) return '';
  try {
    const parsed = new URL(value);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

function sanitizeEmail(rawEmail?: string): string {
  const value = (rawEmail || '').trim();
  if (!value) return '';
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : '';
}

function sanitizeAssetPathOrUrl(rawValue?: string, fallbackPath = ''): string {
  const value = (rawValue || '').trim();
  if (!value) return fallbackPath;
  if (value.startsWith('/')) return value;
  const httpUrl = sanitizeHttpUrl(value);
  return httpUrl || fallbackPath;
}

const siteUrl = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_URL
);
const whatsappBusinessNumber = sanitizePhoneNumber(
  process.env.NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER
);
const whatsappTestersGroupUrl = sanitizeHttpUrl(
  process.env.NEXT_PUBLIC_WHATSAPP_TESTERS_GROUP_URL
);
const businessEmail = sanitizeEmail(process.env.NEXT_PUBLIC_BUSINESS_EMAIL);
const testerRecruitmentEmail = sanitizeEmail(
  process.env.NEXT_PUBLIC_TESTER_RECRUITMENT_EMAIL
);
const closedTestingBlueprintUrl = sanitizeAssetPathOrUrl(
  process.env.NEXT_PUBLIC_CLOSED_TESTING_BLUEPRINT_URL,
  '/resources/closed-testing-questions-blueprint.pdf'
);

export const siteConfig = {
  brandName: 'Afrotesters',
  tagline: 'Coordinated App Testing. Real Tester Participation. Meaningful Feedback.',
  description:
    'Afrotesters is an independent mobile application testing service that helps developers organize Google Play closed testing and custom app testing through real tester participation, coordinated communication, and structured feedback.',
  siteUrl,
  serviceArea: 'Nigeria and Global Android Developers',
  contact: {
    whatsappBusinessNumber,
    whatsappTestersGroupUrl,
    businessEmail,
    testerRecruitmentEmail,
  },
  resources: {
    closedTestingBlueprintUrl,
    isCustomBlueprintUrlConfigured: Boolean(
      process.env.NEXT_PUBLIC_CLOSED_TESTING_BLUEPRINT_URL?.trim()
    ),
  },
  availability: {
    hasWhatsAppBusiness: Boolean(whatsappBusinessNumber),
    hasTesterGroupUrl: Boolean(whatsappTestersGroupUrl),
    hasBusinessEmail: Boolean(businessEmail),
    hasTesterEmail: Boolean(testerRecruitmentEmail),
  },
} as const;

export function getDeveloperWhatsAppUrl(
  message: string = DEFAULT_DEVELOPER_WHATSAPP_MESSAGE
): { href: string; isExternal: boolean } {
  if (!siteConfig.contact.whatsappBusinessNumber) {
    return {
      href: '/contact#developer-contact',
      isExternal: false,
    };
  }
  const encoded = encodeURIComponent(message);
  return {
    href: `https://wa.me/${siteConfig.contact.whatsappBusinessNumber}?text=${encoded}`,
    isExternal: true,
  };
}

export function getTesterGroupUrl(): { href: string; isExternal: boolean } {
  if (!siteConfig.contact.whatsappTestersGroupUrl) {
    return {
      href: '/become-a-tester#tester-channels',
      isExternal: false,
    };
  }
  return {
    href: siteConfig.contact.whatsappTestersGroupUrl,
    isExternal: true,
  };
}

export function getBusinessEmailHref(subject?: string): {
  href: string;
  email: string;
  isConfigured: boolean;
} {
  if (!siteConfig.contact.businessEmail) {
    return {
      href: '/contact#developer-contact',
      email: '',
      isConfigured: false,
    };
  }
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  return {
    href: `mailto:${siteConfig.contact.businessEmail}${query}`,
    email: siteConfig.contact.businessEmail,
    isConfigured: true,
  };
}

export function getTesterEmailHref(subject?: string): {
  href: string;
  email: string;
  isConfigured: boolean;
} {
  if (!siteConfig.contact.testerRecruitmentEmail) {
    return {
      href: '/become-a-tester#tester-channels',
      email: '',
      isConfigured: false,
    };
  }
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  return {
    href: `mailto:${siteConfig.contact.testerRecruitmentEmail}${query}`,
    email: siteConfig.contact.testerRecruitmentEmail,
    isConfigured: true,
  };
}

export function validateSiteConfig(): {
  valid: boolean;
  missingVars: string[];
} {
  const missingVars: string[] = [];
  if (!process.env.NEXT_PUBLIC_SITE_URL) missingVars.push('NEXT_PUBLIC_SITE_URL');
  if (!siteConfig.contact.whatsappBusinessNumber) {
    missingVars.push('NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER');
  }
  if (!siteConfig.contact.whatsappTestersGroupUrl) {
    missingVars.push('NEXT_PUBLIC_WHATSAPP_TESTERS_GROUP_URL');
  }
  if (!siteConfig.contact.businessEmail) {
    missingVars.push('NEXT_PUBLIC_BUSINESS_EMAIL');
  }
  if (!siteConfig.contact.testerRecruitmentEmail) {
    missingVars.push('NEXT_PUBLIC_TESTER_RECRUITMENT_EMAIL');
  }
  return {
    valid: missingVars.length === 0,
    missingVars,
  };
}
