// refs #52 — no call site may count words with its own whitespace split.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const sources = [
  '../src/pages/[lang]/index.astro',
  '../src/pages/[lang]/blog/index.astro',
  '../src/pages/[lang]/blog/[...slug].astro',
  '../src/components/blog/BlogCard.astro',
  '../src/components/blog/ArticleHero.astro',
];

describe('reading-time sources', () => {
  it('uses the shared word counter (or reading time helper) on every call site', () => {
    for (const relative of sources) {
      const file = fileURLToPath(new URL(relative, import.meta.url));
      const source = readFileSync(file, 'utf8');
      expect(source, file).toMatch(/countWords\(|getReadingTime\(|calculateReadingTime\(/);
      expect(source, file).not.toMatch(/split\(\/\\s\+\/\)/);
    }
  });
});
