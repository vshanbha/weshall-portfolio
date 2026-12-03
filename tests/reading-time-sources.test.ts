import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const pages = [
  'src/pages/[lang]/index.astro',
  'src/pages/[lang]/blog/index.astro',
  'src/pages/[lang]/blog/[...slug].astro',
];

describe('reading-time sources', () => {
  it('uses the shared word counter on every card and article page', () => {
    for (const file of pages) {
      const source = readFileSync(file, 'utf8');
      expect(source, file).toContain('countWords(');
      expect(source, file).not.toMatch(/split\(\/\\s\+\/\)/);
    }
  });
});
