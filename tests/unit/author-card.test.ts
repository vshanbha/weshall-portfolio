import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CollectionEntry } from 'astro:content';
import { assertArticleAuthor, resolveAuthorCard } from '../../src/lib/author';

type AuthorEntry = CollectionEntry<'authors'>;
type Avatar = NonNullable<AuthorEntry['data']['avatar']>;

const avatar: Avatar = { src: '/guest.webp', width: 96, height: 96, format: 'webp' };

// Minimal entries: the glob loader supplies id and collection; only data
// drives resolution. url is schema-required, so the helper always provides one.
const authorEntry = (
  name: string,
  bio: string,
  entryAvatar?: Avatar,
  url = `https://example.test/${name.toLowerCase().replace(/\s+/g, '-')}`
): AuthorEntry => ({
  id: name.toLowerCase().replace(/\s+/g, '-'),
  collection: 'authors',
  data: { name, bio, url, ...(entryAvatar ? { avatar: entryAvatar } : {}) },
});

describe('resolveAuthorCard', () => {
  it('returns null when no entry matches — the caller falls back to its defaults', () => {
    expect(resolveAuthorCard('Vishal Shanbhag', [])).toBeNull();
    expect(resolveAuthorCard('Jane Doe', [authorEntry('John Doe', 'Bio.')])).toBeNull();
  });

  it("returns the matching entry's bio, url and avatar", () => {
    const entries = [authorEntry('Jane Doe', 'Writes about testing.', avatar)];
    expect(resolveAuthorCard('Jane Doe', entries)).toEqual({
      bio: 'Writes about testing.',
      url: 'https://example.test/jane-doe',
      avatar,
    });
  });

  it('returns a null avatar when the entry omits it — never another portrait', () => {
    const entries = [authorEntry('Jane Doe', 'Writes about testing.')];
    expect(resolveAuthorCard('Jane Doe', entries)).toEqual({
      bio: 'Writes about testing.',
      url: 'https://example.test/jane-doe',
      avatar: null,
    });
  });

  it('matches the name exactly and case-sensitively', () => {
    const entries = [authorEntry('Jane Doe', 'Bio.')];
    expect(resolveAuthorCard('jane doe', entries)).toBeNull();
    expect(resolveAuthorCard('Jane Doe ', entries)).toBeNull();
  });
});

describe('assertArticleAuthor', () => {
  const siteAuthor = 'Vishal Shanbhag';
  const slug = 'my-post';

  it('passes the site author without any entry — his card uses the defaults', () => {
    expect(() => assertArticleAuthor(siteAuthor, [], siteAuthor, slug)).not.toThrow();
  });

  it('passes a non-site author that resolves to an entry', () => {
    const entries = [authorEntry('Jane Doe', 'Bio.', avatar)];
    expect(() => assertArticleAuthor('Jane Doe', entries, siteAuthor, slug)).not.toThrow();
  });

  it('throws for an unknown non-site author, naming the author, the article and the fix', () => {
    expect(() => assertArticleAuthor('Jane Doe', [], siteAuthor, slug)).toThrow(/Jane Doe/);
    expect(() => assertArticleAuthor('Jane Doe', [], siteAuthor, slug)).toThrow(/my-post/);
    expect(() => assertArticleAuthor('Jane Doe', [], siteAuthor, slug)).toThrow(
      /src\/content\/authors/
    );
    expect(() => assertArticleAuthor('Jane Doe', [], siteAuthor, slug)).toThrow(
      new RegExp(siteAuthor)
    );
    // the message names the required fields, including the easy-to-forget url
    expect(() => assertArticleAuthor('Jane Doe', [], siteAuthor, slug)).toThrow(/"url"/);
  });

  it('rejects an authors entry named like the site owner — it would replace his translated bio', () => {
    const entries = [authorEntry(siteAuthor, 'English-only bio.')];
    expect(() => assertArticleAuthor(siteAuthor, entries, siteAuthor, slug)).toThrow(
      /must not have an authors entry/
    );
    // the global-invariant error names the article that triggered it
    expect(() => assertArticleAuthor(siteAuthor, entries, siteAuthor, slug)).toThrow(/my-post/);
  });

  it('rejects duplicate entries for one name instead of silently taking the first', () => {
    const entries = [authorEntry('Jane Doe', 'First bio.'), authorEntry('Jane Doe', 'Second bio.')];
    expect(() => assertArticleAuthor('Jane Doe', entries, siteAuthor, slug)).toThrow(
      /Duplicate authors entries/
    );
    expect(() => assertArticleAuthor('Jane Doe', entries, siteAuthor, slug)).toThrow(/my-post/);
  });
});

// Her approval is a contract on wording and destination: the byline she
// confirmed on 18 Dec 2026 and the condition that her name on the card
// links to the IADM site. Pinned so a later edit cannot drift either one.
describe("Nurgül Aslan's authors entry (approved 18 Dec 2026)", () => {
  const entry = JSON.parse(
    readFileSync(resolve('src/content/authors/nurgul-aslan.json'), 'utf-8')
  ) as { name: string; bio: string; url: string };

  it("carries her confirmed line — name and title join with ', '", () => {
    expect(`${entry.name}, ${entry.bio}`).toBe(
      'Nurgül Aslan, Founder of IADM and Certified AI Officer (CAIO)'
    );
  });

  it('points at the site her name must link to', () => {
    expect(entry.url).toBe('https://www.iadm.academy');
  });
});
