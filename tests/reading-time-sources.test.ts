// refs #52 — reading-time call sites must not count words with a local split.
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const at = (relativePath: string) => fileURLToPath(new URL(relativePath, import.meta.url));

const sources = [
  '../src/pages/[lang]/index.astro',
  '../src/pages/[lang]/blog/index.astro',
  '../src/pages/[lang]/blog/[...slug].astro',
  '../src/components/blog/BlogCard.astro',
  '../src/components/blog/ArticleHero.astro',
  '../src/components/blog/RelatedPosts.astro',
  '../src/lib/utils.ts',
];

const importingSources = () => {
  const src = at('../src');
  return readdirSync(src, { recursive: true })
    .filter((name) => /\.(astro|ts|tsx)$/.test(String(name)))
    .map((name) => join(src, String(name)))
    .filter((file) => /from\s+['"][^'"]*reading-time['"]/.test(readFileSync(file, 'utf8')))
    .map((file) => `../${relative(at('..'), file)}`)
    .sort();
};

describe('reading-time sources', () => {
  it('lists every file that imports the shared counter', () => {
    expect(importingSources()).toEqual([...sources].sort());
  });

  it('uses the shared counter without a local word split', () => {
    for (const sourceFile of sources) {
      const file = at(sourceFile);
      const source = readFileSync(file, 'utf8');
      expect(source, file).toMatch(/\b(countWords|calculateReadingTime|getReadingTime)\(/);
      expect(source, file).not.toMatch(
        /\b(body|description|content|raw|markdown)\s*\.\s*split\(|\.split\(\s*\/\\s/
      );
    }
  });
});
