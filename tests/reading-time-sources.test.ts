// refs #52 — reading-time call sites must not count words with a local split.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const sources = [
  '../src/pages/[lang]/index.astro',
  '../src/pages/[lang]/blog/index.astro',
  '../src/pages/[lang]/blog/[...slug].astro',
  '../src/components/blog/BlogCard.astro',
  '../src/components/blog/ArticleHero.astro',
  '../src/components/blog/RelatedPosts.astro',
];

describe('reading-time sources', () => {
  it('uses the shared counter without a local word split', () => {
    expect(sources.length).toBeGreaterThan(0);
    for (const relative of sources) {
      const file = fileURLToPath(new URL(relative, import.meta.url));
      const source = readFileSync(file, 'utf8');
      expect(source, file).toMatch(/\b(countWords|calculateReadingTime|getReadingTime)\(/);
      expect(source, file).not.toMatch(/(description|body)\.split\(|split\(\/\\s\+\/\)/);
    }
  });
});
