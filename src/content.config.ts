import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { defaultLocale, locales } from './i18n/config';
import { relatedArticleSchema } from './lib/related-article';

// Content frontmatter accepts exactly the enabled locales — derived from the
// single switch in src/i18n/config.ts, never a second copy of the list.
const localeEnum = z.enum(locales);

/**
 * Image provenance — source of truth for AI transparency (EU AI Act Art. 50).
 *
 * Only known, truthful values may be written here. Never use placeholders such
 * as `unknown` or `optional`; omit the key instead. Absent optional keys mean
 * "not recorded by the publisher", not "unknown but asserted".
 */
const imageProvenance = z
  .object({
    kind: z.enum(['ai-generated']),
    /** Visible disclosure text rendered under the hero image. */
    disclosure: z.string().min(1).max(200),
    /** Generation system as recorded by the source (manifest or publisher records). */
    system: z.string().min(1).max(120).optional(),
    /** System/model version — only when it can be verified. */
    systemVersion: z.string().min(1).max(60).optional(),
    createdOn: z.coerce.date().optional(),
    sourceUrl: z.url().optional(),
    /** Publish only after confirming the prompt is safe to make public. */
    prompt: z.string().min(1).optional(),
  })
  .optional();

// Articles collection (primary content type)
const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().max(120),
        /**
         * Optional shorter title used ONLY for the <title>/og:title tag:
         * SEO.astro composes `${title} - ${siteConfig.name}` (the suffix is
         * 17 chars), so ≤43 keeps the composed tag within the ~60 chars
         * search engines display. The visible hero/h1, RSS, and card titles
         * keep the full `title`. Omit it and the full title is used
         * everywhere.
         */
        seoTitle: z.string().max(43).optional(),
        description: z.string().max(250),
        publishedAt: z.coerce.date(),
        updatedAt: z.coerce.date().optional(),
        author: z.string().default('Vishal Shanbhag'),
        image: image().optional(),
        imageAlt: z.string().optional(),
        heroCaption: z.string().max(200).optional(),
        imageProvenance,
        tags: z.array(z.string()).default([]),
        draft: z.boolean().default(false),
        featured: z.boolean().default(false),
        locale: localeEnum.default(defaultLocale),
        /**
         * Editorial review gate (see `AGENTS.md` and the Manual Export Gate Protocol).
         * These three values are copied from the source article in the private vault, which
         * records the human review behind the export gate.
         */
        reviewed: z.boolean().default(false),
        ai_assisted: z.boolean().default(false),
        human_reviewed: z.boolean().default(false),
      })
      // Review gate: nothing reaches the site without a recorded human review.
      .refine((data) => data.draft === true || data.reviewed === true, {
        message:
          'Published articles must pass the review gate: set `reviewed: true` once the human review is done (see AGENTS.md).',
        path: ['reviewed'],
      }),
});

// Blog collection with Content Layer API
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(100),
      description: z.string().max(200),
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      author: z.string().default('Team'),
      image: image().optional(),
      imageAlt: z.string().optional(),
      heroCaption: z.string().max(200).optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      featured: z.boolean().default(false),
      locale: localeEnum.default(defaultLocale),
    }),
});

// Pages collection for static pages
const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updatedAt: z.coerce.date().optional(),
    locale: localeEnum.default(defaultLocale),
  }),
});

// Authors collection
const authors = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/authors' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      bio: z.string(),
      avatar: image().optional(),
      // The card's outbound link. http(s) only: bare z.url() accepts any
      // scheme, and this value becomes an <a href>. (zod's protocol filter
      // takes a RegExp — the string-array form rejects every URL.)
      url: z.url({ protocol: /^https?$/ }),
      social: z
        .object({
          twitter: z.string().optional(),
          github: z.string().optional(),
          linkedin: z.string().optional(),
        })
        .optional(),
    }),
});

// FAQs collection (for JSON-LD FAQ schema)
const faqs = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/faqs' }),
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    category: z.string().optional(),
    order: z.number().default(0),
    locale: localeEnum.default(defaultLocale),
  }),
});

// Philosophy collection — brand philosophy pages ("The way we build.")
const philosophy = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/philosophy' }),
  schema: z
    .object({
      title: z.string().max(120),
      description: z.string().max(250).optional(),
      updatedAt: z.coerce.date().optional(),
      locale: localeEnum.default(defaultLocale),
      reviewed: z.boolean().default(false),
    })
    // Review gate: philosophy pages are permanent brand copy, same gate as articles.
    .refine((data) => data.reviewed === true, {
      message:
        'Philosophy pages must pass the review gate: set `reviewed: true` once the human review is done (see AGENTS.md).',
      path: ['reviewed'],
    }),
});

// AI Agent skills collection — the browsable index of the agent skills we
// publish. The raw SKILL.md for each skill is served from
// public/skills/<slug>/SKILL.md (the branding precedent); this collection is
// the listing page over those files, so a new skill is one folder drop: drop
// the SKILL.md into public/skills/<slug>/ and a matching FLAT entry here (no
// subfolders — the page derives the raw URL from the entry id and fails the
// build if that public file is missing, so there is no URL to keep in sync).
// `version` is required and numeric X.Y.Z (no prerelease/build suffix);
// there is no default.
const skills = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/skills' }),
  schema: z.object({
    name: z.string().min(1).max(60),
    description: z.string().max(200),
    version: z.string().regex(/^\d+\.\d+\.\d+$/, 'version must be numeric X.Y.Z, e.g. 1.0.0'),
    // numeric X.Y.Z only — the listing prints `v{version}` verbatim, so
    // prerelease/build suffixes (1.0.0-rc.1, 1.0.0+build) stay out on purpose.
    licence: z.string().default('MIT'),
    publishedAt: z.coerce.date(),
    /** Blog article that introduced this skill — three-stage rule in src/lib/related-article.ts. */
    relatedArticle: relatedArticleSchema.optional(),
    locale: localeEnum.default(defaultLocale),
    // Staged skills stay in the repository but never render: the listing,
    // the JSON-LD and the raw-URL guard all skip draft entries until the
    // skill is ready to go public (user ruling 2026-12-18). Unlike article
    // drafts there is no show-in-dev preview: hiding is unconditional, and
    // the public SKILL.md keeps serving to anyone with its URL.
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  articles,
  blog,
  pages,
  authors,
  faqs,
  philosophy,
  skills,
};
