import { describe, expect, it } from 'vitest';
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

  it('passes the site author without any entry — his card uses the defaults', () => {
    expect(() => assertArticleAuthor(siteAuthor, [], siteAuthor)).not.toThrow();
  });

  it('passes a non-site author that resolves to an entry', () => {
    const entries = [authorEntry('Jane Doe', 'Bio.', avatar)];
    expect(() => assertArticleAuthor('Jane Doe', entries, siteAuthor)).not.toThrow();
  });

  it('throws for an unknown non-site author, naming the author and the fix', () => {
    expect(() => assertArticleAuthor('Jane Doe', [], siteAuthor)).toThrow(/Jane Doe/);
    expect(() => assertArticleAuthor('Jane Doe', [], siteAuthor)).toThrow(/src\/content\/authors/);
    expect(() => assertArticleAuthor('Jane Doe', [], siteAuthor)).toThrow(new RegExp(siteAuthor));
    // the message names the required fields, including the easy-to-forget url
    expect(() => assertArticleAuthor('Jane Doe', [], siteAuthor)).toThrow(/"url"/);
  });

  it('rejects an authors entry named like the site owner — it would replace his translated bio', () => {
    const entries = [authorEntry(siteAuthor, 'English-only bio.')];
    expect(() => assertArticleAuthor(siteAuthor, entries, siteAuthor)).toThrow(
      /must not have an authors entry/
    );
  });

  it('rejects duplicate entries for one name instead of silently taking the first', () => {
    const entries = [authorEntry('Jane Doe', 'First bio.'), authorEntry('Jane Doe', 'Second bio.')];
    expect(() => assertArticleAuthor('Jane Doe', entries, siteAuthor)).toThrow(
      /Duplicate authors entries/
    );
  });
});
