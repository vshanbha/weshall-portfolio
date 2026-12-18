import { defaultLocale, intlDateTags, type Locale } from '@/i18n/config';
import { calculateReadingTime, countWords } from './reading-time';

/**
 * Format a date for display
 *
 * British English order via the shared `intlDateTags` map (docs/STANDARDS.md,
 * Language rule): "17 December 2026", never the US "December 17, 2026".
 * `timeZone: 'UTC'` pins the day — content dates are UTC midnight from
 * `z.coerce.date()`, so a machine in a western timezone must not render the
 * previous day next to a `datetime` attribute that says otherwise.
 */
export function formatDate(date: Date, locale: Locale = defaultLocale): string {
  return new Intl.DateTimeFormat(intlDateTags[locale], {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/**
 * Calculate reading time for content
 */
export function getReadingTime(content: string): number {
  return calculateReadingTime(countWords(content));
}

/**
 * Generate a unique ID
 */
export function generateId(prefix = 'id'): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * Check if a URL is external
 */
export function isExternalUrl(url: string): boolean {
  return url.startsWith('http://') || url.startsWith('https://');
}
