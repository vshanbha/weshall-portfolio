import { describe, expect, it } from 'vitest';
import siteConfig from '../../src/config/site.config';
import { de } from '../../src/i18n/translations/de';
import { en } from '../../src/i18n/translations/en';
import { hi } from '../../src/i18n/translations/hi';
import { mr } from '../../src/i18n/translations/mr';

describe('site config', () => {
  it('bookingUrl points at the cal.com conversation event', () => {
    expect(siteConfig.bookingUrl).toBe('https://cal.com/vshanbhag/conversation-with-vishal');
  });

  it('bookingUrl is safe to interpolate into a CSS attribute selector', () => {
    expect(siteConfig.bookingUrl).not.toMatch(/["\\]/);
  });

  it('siteConfig.url resolves to a non-empty value', () => {
    expect(siteConfig.url.trim()).not.toBe('');
  });

  it('every locale books through siteConfig.bookingUrl', () => {
    for (const bundle of [en, de, hi, mr]) {
      expect(bundle.contact.free.url).toBe(siteConfig.bookingUrl);
    }
  });
});
