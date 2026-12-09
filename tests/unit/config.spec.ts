import { describe, expect, it } from 'vitest';
import siteConfig from '../../src/config/site.config';

describe('site config', () => {
  it('bookingUrl points at the cal.com conversation event', () => {
    expect(siteConfig.bookingUrl).toBe('https://cal.com/vshanbhag/conversation-with-vishal');
  });

  it('bookingUrl is safe to interpolate into a CSS attribute selector', () => {
    expect(siteConfig.bookingUrl).not.toMatch(/["\\]/);
  });
});
