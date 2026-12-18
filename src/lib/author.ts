import type { CollectionEntry } from 'astro:content';

/**
 * Per-author card data resolved from the `authors` collection. `avatar` is
 * null when the entry omits it — callers must render no image rather than
 * substitute another author's portrait. `url` is the card's outbound link
 * (schema-enforced http(s)).
 */
export type ResolvedAuthorCard = {
  bio: string;
  url: string;
  avatar: NonNullable<CollectionEntry<'authors'>['data']['avatar']> | null;
};

/**
 * Resolve the author-card data for an article's `author` name.
 *
 * Returns null when no entry matches; the caller then falls back to its
 * defaults — the site owner's fixed portrait and translated bio. The owner
 * deliberately has no entry so his bio stays locale-translated via `t()`;
 * a guest gets an entry with their own bio and avatar.
 *
 * Matching is exact and case-sensitive: the frontmatter `author` must equal
 * the entry's `name` verbatim.
 */
export function resolveAuthorCard(
  author: string,
  entries: CollectionEntry<'authors'>[]
): ResolvedAuthorCard | null {
  const entry = entries.find((e) => e.data.name === author);
  if (!entry) return null;
  return { bio: entry.data.bio, url: entry.data.url, avatar: entry.data.avatar ?? null };
}

/**
 * Build-time guard: every article author must be either the site owner
 * (whose card uses the default portrait and translated bio) or a resolvable
 * `authors` entry. Throws during `astro build` otherwise, so a guest article
 * can never ship with the owner's photo under the guest's name.
 */
export function assertArticleAuthor(
  author: string,
  entries: CollectionEntry<'authors'>[],
  siteAuthor: string
): void {
  if (author === siteAuthor || resolveAuthorCard(author, entries) !== null) return;
  throw new Error(
    `Unknown article author "${author}" — add src/content/authors/<slug>.json ` +
      `with a matching "name" (plus bio and avatar), or set the article's ` +
      `author to "${siteAuthor}".`
  );
}
