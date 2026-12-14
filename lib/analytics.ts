import type { AnalyticsEventName } from '@/types';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  payload: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;

  const eventRecord = {
    event: eventName,
    timestamp: new Date().toISOString(),
    ...payload,
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(eventRecord);
  }

  window.dispatchEvent(
    new CustomEvent('afrotesters:analytics', { detail: eventRecord })
  );
}
