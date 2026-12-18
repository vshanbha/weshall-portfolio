import { describe, it, expect } from 'vitest';
import {
  locales,
  defaultLocale,
  localeNames,
  localeFlags,
  isValidLocale,
  intlDateTags,
  type Locale,
} from '@/i18n/config';
import { formatDate } from '@/lib/utils';
import { routes } from '@/i18n/routes';
import { t } from '@/i18n';
import { en } from '@/i18n/translations/en';
import { de } from '@/i18n/translations/de';
import { hi } from '@/i18n/translations/hi';
import { mr } from '@/i18n/translations/mr';

/**
 * Regression tests for issue #20: locale data must match the enabled-locale
 * list exactly — no stale entries for aspirational locales, no missing keys —
 * and every translation file must mirror the English key structure.
 *
 * These invariants are also enforced at compile time (`satisfies` on routes
 * and translation files, `Record<Locale, …>` on the locale maps). These tests
 * are the runtime backstop: they catch drift in the data the types guard
 * (stale or missing entries) even if the `satisfies` clauses or the strict
 * record types are ever removed or loosened again.
 */

/** Flatten a translation object to dotted key paths (leaf values only). */
function keyPaths(obj: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return value !== null && typeof value === 'object'
      ? keyPaths(value as Record<string, unknown>, path)
      : [path];
  });
}

const enabled = [...locales];

describe('locale invariants (issue #20)', () => {
  it('defaultLocale is an enabled locale', () => {
    expect(locales).toContain(defaultLocale);
  });

  it('every route defines slugs for exactly the enabled locales', () => {
    for (const [routeId, definition] of Object.entries(routes)) {
      const slugLocales = Object.keys(definition)
        .filter((key) => key !== 'nav')
        .sort();
      expect(slugLocales, `route "${routeId}" slug locales`).toEqual([...enabled].sort());
    }
  });

  it('localeNames covers exactly the enabled locales', () => {
    expect(Object.keys(localeNames).sort()).toEqual([...enabled].sort());
  });

  it('localeFlags covers exactly the enabled locales', () => {
    expect(Object.keys(localeFlags).sort()).toEqual([...enabled].sort());
  });

  it('intlDateTags covers exactly the enabled locales with British-order output', () => {
    expect(Object.keys(intlDateTags).sort()).toEqual([...enabled].sort());
    const sample = new Date('2026-12-17T00:00:00Z');
    const expected: Record<string, string> = {
      'en-GB': '17 Dec 2026',
      'de-DE': '17. Dez. 2026',
    };
    const expectedLong: Record<string, string> = {
      'en-GB': '17 December 2026',
      'de-DE': '17. Dezember 2026',
    };
    // no stale expected keys for tags the map no longer uses
    expect(Object.keys(expected).sort()).toEqual([...new Set(Object.values(intlDateTags))].sort());
    for (const [locale, tag] of Object.entries(intlDateTags)) {
      expect(expected[tag], `no expected rendering for ${tag}`).toBeDefined();
      const rendered = new Intl.DateTimeFormat(tag, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(sample);
      // Exactness is deliberate (the e2e normalises separators defensively,
      // this one does not): if an ICU bump changes the output, the site
      // output changed too — update STANDARDS.md and check the e2e shapes
      // (the loose de-DE shape may need no change).
      expect(rendered, `date output for ${locale} (${tag})`).toBe(expected[tag]);
      // and never the US order the Language rule bans
      expect(rendered).not.toMatch(/^[A-Z][a-z]{2} \d{1,2},/);
      // the long form goes through the real helper, so drift in formatDate()
      // fails here too
      expect(formatDate(sample, locale as Locale), `formatDate long form for ${locale}`).toBe(
        expectedLong[tag]
      );
    }
  });

  it('aspirational locales (hi, mr) are known but not routable', () => {
    expect(isValidLocale('en')).toBe(true);
    expect(isValidLocale('de')).toBe(true);
    expect(isValidLocale('hi')).toBe(false);
    expect(isValidLocale('mr')).toBe(false);
  });
});

describe('translation key parity (issue #20)', () => {
  const enKeys = keyPaths(en as unknown as Record<string, unknown>).sort();

  it('English bundle is non-empty (guards the parity check itself)', () => {
    expect(enKeys.length).toBeGreaterThan(0);
  });

  for (const [name, bundle] of [
    ['de', de],
    ['hi', hi],
    ['mr', mr],
  ] as const) {
    it(`${name} has exactly the same keys as en`, () => {
      const keys = keyPaths(bundle as unknown as Record<string, unknown>).sort();
      const missing = enKeys.filter((key) => !keys.includes(key));
      const extra = keys.filter((key) => !enKeys.includes(key));
      expect(missing, 'keys missing from this locale').toEqual([]);
      expect(extra, 'keys not present in en').toEqual([]);
    });
  }
});

describe('t() parameter interpolation', () => {
  it('substitutes {param} placeholders', () => {
    expect(t('blog.authorAboutLinkExternal', 'en', { author: 'Jane Doe' })).toBe(
      'More about Jane Doe'
    );
  });

  it('inserts values containing $ literally — never as a replacement pattern', () => {
    expect(t('blog.authorAboutLinkExternal', 'en', { author: 'John $& Doe' })).toBe(
      'More about John $& Doe'
    );
  });
});

describe('blog.authorAboutLinkExternal placeholder parity', () => {
  it.each([
    ['en', en],
    ['de', de],
    ['hi', hi],
    ['mr', mr],
  ] as const)('%s keeps the {author} placeholder', (_name, bundle) => {
    expect(bundle.blog.authorAboutLinkExternal).toContain('{author}');
  });
});
