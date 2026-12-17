import { calculateReadingTime, countWords } from './reading-time';

/**
 * Format a date for display
 *
 * British English by default (docs/STANDARDS.md, Language rule): the site
 * renders "17 December 2026", never the US "December 17, 2026". Callers
 * passing a locale must take the tag from `intlDateTags`, not a raw
 * `en`/`en-US` string.
 */
export function formatDate(date: Date, locale = 'en-GB'): string {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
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
