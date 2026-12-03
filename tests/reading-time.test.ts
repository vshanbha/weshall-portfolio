import { describe, it, expect } from 'vitest';
import { calculateReadingTime, countWords } from '@/lib/reading-time';
import { getReadingTime } from '@/lib/utils';

describe('calculateReadingTime', () => {
  it('returns 1 for short content', () => {
    expect(calculateReadingTime(50)).toBe(1);
    expect(calculateReadingTime(1)).toBe(1);
    expect(calculateReadingTime(0)).toBe(1);
  });

  it('calculates correctly at default 200 wpm', () => {
    expect(calculateReadingTime(200)).toBe(1);
    expect(calculateReadingTime(400)).toBe(2);
    expect(calculateReadingTime(600)).toBe(3);
    expect(calculateReadingTime(1000)).toBe(5);
  });

  it('rounds up fractional minutes', () => {
    expect(calculateReadingTime(201)).toBe(2);
    expect(calculateReadingTime(399)).toBe(2);
    expect(calculateReadingTime(500)).toBe(3);
  });

  it('respects custom wordsPerMinute', () => {
    expect(calculateReadingTime(150, 150)).toBe(1);
    expect(calculateReadingTime(300, 150)).toBe(2);
    expect(calculateReadingTime(100, 250)).toBe(1);
  });
});

// refs #52 — word counting must stay consistent across cards and article pages.
describe('countWords', () => {
  it('ignores inline SVG markup and counts only visible words', () => {
    const body = 'Hello <svg width="22" aria-hidden="true"><path d="M8 36L8 10"/></svg> world';
    expect(countWords(body)).toBe(2);
  });

  // Deliberate: a bare '<' is prose, not a tag, and must stay counted.
  it('keeps bare angle brackets in prose', () => {
    expect(countWords('a < b and c > d')).toBe(7);
  });

  it('does not swallow later paragraphs after a stray tag-like opener', () => {
    expect(countWords('a <b\n\nreal prose here\n\nc > d')).toBe(8);
  });

  it('ignores HTML comments and MDX module lines', () => {
    expect(countWords('hello <!-- hidden words here --> world')).toBe(2);
    expect(countWords("import { Image } from 'astro:assets';\nhello world")).toBe(2);
  });

  it('ignores a multi-line Image tag and fenced code', () => {
    const body = 'before\n<Image\n  src={x}\n  alt="y"\n/>\nafter\n\n```\ncode words here\n```';
    expect(countWords(body)).toBe(2);
  });

  it('ignores indented code fences', () => {
    expect(countWords('before\n   ```sh\n   code words here\n   ```\nafter')).toBe(2);
  });

  it('keeps prose that merely starts with export', () => {
    expect(countWords('export controls were tightened\nhello world')).toBe(6);
  });

  it('matches nested tilde fences by their own delimiter', () => {
    expect(countWords('before\n```md\n~~~js\ncode words here\n~~~\n```\nafter')).toBe(2);
  });

  it('strips export statements but keeps export prose', () => {
    expect(countWords('export function foo() {}\nhello world')).toBe(2);
    expect(countWords('export type Foo = string;\nhello world')).toBe(2);
    expect(countWords('export default is the usual choice\nhello world')).toBe(8);
  });

  it('accepts a closing fence longer than its opener', () => {
    expect(countWords('before\n```js\ncode words here\n````\nafter')).toBe(2);
  });

  it('strips semicolon-less imports and imports with a trailing comment', () => {
    expect(countWords("import { Image } from 'astro:assets'\nhello world")).toBe(2);
    expect(countWords("import { Image } from 'astro:assets'; // hero\nhello world")).toBe(2);
    expect(countWords("import './styles.css';\nhello world")).toBe(2);
  });

  it('keeps prose that looks like an import or an export', () => {
    expect(countWords('import duties were raised;\nhello world')).toBe(6);
    expect(countWords('export default is fine = good\nhello world')).toBe(8);
    expect(countWords('export constant is fine\nhello world')).toBe(6);
    expect(countWords('export class actions were filed\nhello world')).toBe(7);
    expect(countWords('export interface design matters\nhello world')).toBe(6);
    expect(countWords('export function rooms are cheap\nhello world')).toBe(7);
  });

  // CommonMark: a fence with trailing text is not a closer, so the rest of
  // the body stays inside the (unterminated) code block.
  it('treats a fence with trailing text as unclosed', () => {
    expect(countWords('before\n```js\ncode words here\n``` trailing\nafter')).toBe(1);
  });

  it('handles empty and missing bodies', () => {
    expect(countWords('')).toBe(0);
    expect(countWords(undefined)).toBe(0);
  });
});

describe('getReadingTime', () => {
  it('strips markup and keeps the one-minute floor', () => {
    expect(getReadingTime('<svg width="22"></svg> hello')).toBe(1);
    expect(getReadingTime('')).toBe(1);
  });
});
