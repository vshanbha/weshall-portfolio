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
 * can never ship with the owner's photo under the guest's name. Also rejects
 * the two ways that mapping breaks silently: an entry named like the site
 * owner (it would replace his translated bio on every locale) and duplicate
 * entries under the article's author name (the resolver would take the
 * first). Duplicates for a name no article references cannot affect output
 * and are caught here as soon as an article by that author arrives.
 * `articleSlug` names the triggering article in every error message.
 */
export function assertArticleAuthor(
  author: string,
  entries: CollectionEntry<'authors'>[],
  siteAuthor: string,
  articleSlug: string
): void {
  if (entries.some((e) => e.data.name === siteAuthor)) {
    throw new Error(
      `The site author "${siteAuthor}" must not have an authors entry — the ` +
        `site owner's card uses the fixed portrait and the translated bio ` +
        `(triggered by article "${articleSlug}").`
    );
  }
  const matches = entries.filter((e) => e.data.name === author);
  if (matches.length > 1) {
    throw new Error(
      `Duplicate authors entries for "${author}" — keep exactly one ` +
        `src/content/authors/<slug>.json per name (article "${articleSlug}").`
    );
  }
  if (author === siteAuthor || matches.length === 1) return;
  throw new Error(
    `Unknown article author "${author}" in article "${articleSlug}" — add ` +
      `src/content/authors/<slug>.json with a matching "name" (plus "bio" ` +
      `and "url"), or set the article's author to "${siteAuthor}".`
  );
}
