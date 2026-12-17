import { describe, expect, it } from 'vitest';
import { relatedArticleSchema } from '../../src/lib/related-article';

describe('relatedArticle schema (skills collection)', () => {
  it.each(['/blog/post-1', '/en/blog/post-1/', '/skills#usage', '/'])(
    'accepts the internal path %s',
    (value) => {
      expect(relatedArticleSchema.safeParse(value).success).toBe(true);
    }
  );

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
  ])('rejects %s (%s)', (value) => {
    expect(relatedArticleSchema.safeParse(value).success).toBe(false);
  });
});
