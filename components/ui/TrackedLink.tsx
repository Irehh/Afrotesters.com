'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import type { AnalyticsEventName } from '@/types';
import { trackEvent } from '@/lib/analytics';

interface TrackedLinkProps {
  href: string;
  isExternal?: boolean;
  eventName: AnalyticsEventName;
  eventLabel?: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

export function TrackedLink({
  href,
  isExternal = false,
  eventName,
  eventLabel,
  className = '',
  children,
  ariaLabel,
}: TrackedLinkProps) {
  const handleClick = () => {
    trackEvent(eventName, {
      label: eventLabel || href,
      destination: href,
    });
  };

  if (isExternal || href.startsWith('mailto:') || href.endsWith('.pdf')) {
    return (
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        onClick={handleClick}
        aria-label={ariaLabel}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </Link>
  );
}
