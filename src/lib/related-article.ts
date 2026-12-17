import { z } from 'astro/zod';

/**
 * Frontmatter rule for a link to one of our own pages (skills collection).
 *
 * Three stages, each catching what the previous one cannot:
 * 1. leading slash, never doubled — `''`, `blog/x`, `#anchor` and `//host/…`
 *    never reach the parser;
 * 2. WHATWG URL resolution against a local base — backslashes, schemes and
 *    anything that escapes to another origin fails;
 * 3. control characters — the URL parser strips tab/LF/CR before resolving,
 *    so they must be rejected outright. C1 controls (U+0080–U+009F) are
 *    deliberately allowed: the parser percent-encodes those, so no escape is
 *    possible through them.
 *
 * Split out of content.config.ts so all three stages are unit-testable
 * (Gate B, 2026-12-17).
 */
export const relatedArticleSchema = z
  .string()
  .regex(
    /^\/(?!\/)/,
    'relatedArticle must be an internal path starting with / (not protocol-relative)'
  )
  .refine((value) => {
    try {
      return new URL(value, 'http://int.test').origin === 'http://int.test';
    } catch {
      return false;
    }
  }, 'relatedArticle must be an internal path, not an external or protocol-relative URL')
  .refine(
    (value) =>
      [...value].every((char) => {
        const code = char.codePointAt(0) ?? 0;
        return code > 0x1f && code !== 0x7f;
      }),
    'relatedArticle must not contain control characters'
  );
