import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const source = (file: string) =>
  readFileSync(new URL(`../../src/components/layout/${file}`, import.meta.url), 'utf8');

const occurrences = (text: string, needle: string) => text.split(needle).length - 1;

describe('brand wordmark contrast', () => {
  it('does not use the low-contrast brand-500 on the light-theme wordmark', () => {
    for (const file of ['Header.astro', 'Footer.astro']) {
      expect(source(file), file).not.toContain('text-brand-500');
    }
  });

  it('uses the AA-safe brand token at every wordmark site', () => {
    expect(occurrences(source('Header.astro'), 'text-brand-600 dark:text-brand-400')).toBe(1);
    expect(occurrences(source('Footer.astro'), 'text-brand-600 dark:text-brand-400')).toBe(3);
  });

  it('uses the lighter brand token at every inverted footer site', () => {
    expect(occurrences(source('Footer.astro'), "'text-brand-400'")).toBe(3);
  });
});
