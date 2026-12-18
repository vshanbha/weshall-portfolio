import { describe, expect, it } from 'vitest';
import { relatedArticleSchema } from '../../src/lib/related-article';

describe('relatedArticle schema (skills collection)', () => {
  // C1 controls (e.g. NEL) are percent-encoded by the URL parser without
  // changing the origin, so the documented policy lets them through.
  const c1NelPath = '/a' + String.fromCharCode(0x85) + 'b';

  it.each(['/blog/post-1', '/en/blog/post-1/', '/skills#usage', '/'])(
    'accepts the internal path %s',
    (value) => {
      expect(relatedArticleSchema.safeParse(value).success).toBe(true);
    }
  );

  it('accepts a C1 control (U+0085 NEL): percent-encoded by the parser, not an escape', () => {
    expect(relatedArticleSchema.safeParse(c1NelPath).success).toBe(true);
  });

  it.each([
    ['', 'empty string'],
    ['blog/post-1', 'relative path without leading slash'],
    ['#anchor', 'fragment only'],
    ['//evil.test/x', 'protocol-relative'],
    ['///evil.test/x', 'triple slash'],
    ['https://evil.test/x', 'absolute URL'],
    ['javascript:alert(1)', 'script scheme'],
    ['/\\evil.test/x', 'backslash normalised to slash by the URL parser'],
    ['/a\nb/post', 'control character stripped before resolution'],
    ['/\t/evil.test/x', 'tab stripped before resolution → protocol-relative'],
  ])('rejects %s (%s)', (value) => {
    expect(relatedArticleSchema.safeParse(value).success).toBe(false);
  });
});
