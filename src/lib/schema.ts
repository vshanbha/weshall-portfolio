import type {
  WebSite,
  WebPage,
  Organization,
  BlogPosting,
  BreadcrumbList,
  FAQPage,
  Service,
  Person,
  SoftwareSourceCode,
  WithContext,
} from 'schema-dts';
import siteConfig from '@/config/site.config';
import { defaultLocale, type Locale } from '@/i18n/config';
import { getLocalizedPath } from '@/i18n/helpers';

/**
 * Create WebSite schema for homepage
 *
 * @param description - Page-language description for the schema. Defaults to
 *   the English site config so existing callers are unchanged.
 */
export function createWebsiteSchema(
  description: string = siteConfig.description
): WithContext<WebSite> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    description,
  };
}

/**
 * Create Organization schema
 */
export function createOrganizationSchema(): WithContext<Organization> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    sameAs: siteConfig.socialLinks,
    contactPoint: siteConfig.phone
      ? {
          '@type': 'ContactPoint',
          telephone: siteConfig.phone,
          contactType: 'customer service',
        }
      : undefined,
  };
}

/**
 * Create BlogPosting schema for blog posts
 */
export function createBlogPostSchema(post: {
  title: string;
  description: string;
  url: string;
  image: string;
  datePublished: Date;
  dateModified?: Date;
  author: { name: string; url?: string };
  /** Absolute URL of the locale-specific editorial-standards statement. */
  publishingPrinciples: string;
  /** Visible caption shown with the article image (AI-generated images must disclose). */
  imageCaption?: string;
  /** Credit line for the article image, when one applies. */
  imageCredit?: string;
}): WithContext<BlogPosting> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    url: post.url,
    image:
      post.imageCaption || post.imageCredit
        ? {
            '@type': 'ImageObject',
            url: post.image,
            caption: post.imageCaption,
            creditText: post.imageCredit,
          }
        : post.image,
    datePublished: post.datePublished.toISOString(),
    dateModified: post.dateModified?.toISOString() || post.datePublished.toISOString(),
    publishingPrinciples: post.publishingPrinciples,
    author: {
      '@type': 'Person',
      name: post.author.name,
      url: post.author.url,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': post.url,
    },
  };
}

/**
 * Create WebPage schema for an article page.
 *
 * A second, standalone JSON-LD object (no `@graph`) carrying the
 * publisher-level transparency fields: who reviewed the content, and where the
 * publishing principles are published. The reviewer is an inline Person — no
 * separate identity node is created.
 */
export function createWebPageSchema(page: {
  url: string;
  reviewedBy: { name: string; url?: string };
  publishingPrinciples: string;
}): WithContext<WebPage> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    url: page.url,
    reviewedBy: {
      '@type': 'Person',
      name: page.reviewedBy.name,
      url: page.reviewedBy.url,
    },
    publishingPrinciples: page.publishingPrinciples,
  };
}

/**
 * Create BreadcrumbList schema
 */
export function createBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
): WithContext<BreadcrumbList> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Create Person schema for about page
 *
 * @param locale - Locale of the about page. The emitted URL is
 *   locale-prefixed and trailing-slashed so it matches the page canonical —
 *   the bare `/about` 301-hops through the redirect shims.
 */
export function createPersonSchema(locale: Locale = defaultLocale): WithContext<Person> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Vishal Shanbhag',
    givenName: 'Vishal',
    familyName: 'Shanbhag',
    jobTitle: 'Senior Architect & Engineering Lead',
    // Canonical about URL, derived from the typed route helper so a locale
    // slug change cannot silently drift the schema; trailing slash matches
    // the page canonical (the slash-less form 301-hops before resolving).
    // Built with new URL so a SITE_URL carrying a trailing slash cannot
    // double it.
    url: new URL(getLocalizedPath('about', locale), siteConfig.url).toString(),
    sameAs: [
      'https://www.linkedin.com/in/vishal-shanbhag-70b679a/',
      'https://www.baeldung.com/author/vishalshanbhag/',
      'https://javapro.io/author/vishalshanbhag/',
      'https://medium.com/@vvsvish',
      'https://github.com/vshanbha',
      'https://stackoverflow.com/users/2324541/vvs',
    ],
    knowsAbout: [
      'Enterprise Architecture',
      'AI Integration',
      'Java/JVM',
      'Cloud-Native Architecture',
      'Banking & FinTech',
      'Technical Leadership',
    ],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Mumbai University',
    },
    knowsLanguage: ['English', 'Hindi', 'Marathi', 'Konkani', 'German'],
  };
}

/**
 * Create Service schema for work page
 */
export function createServiceSchema(): WithContext<Service> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: [
      'Senior Architecture Advisory',
      'AI Integration',
      'Technical Hiring Advisory',
      'Embedded Engineering',
    ],
    provider: {
      '@type': 'Person',
      name: 'Vishal Shanbhag',
      jobTitle: 'Senior Architect & Engineering Lead',
      url: siteConfig.url,
      sameAs: ['https://www.linkedin.com/in/vishal-shanbhag-70b679a/'],
    } as Person,
    description:
      "For founders and technical leads facing the decisions whose consequences are paid in time and money: build or buy, who to hire, and whether what AI built will hold. I've been making those decisions in production for twenty years.",
    areaServed: ['DE', 'UK', 'US', 'EU'],
  };
}

/**
 * Create SoftwareSourceCode schema for a published agent skill.
 *
 * The `url` is the raw SKILL.md that tools and directories fetch, so the
 * schema points at the fetchable artifact, not the listing page.
 */
export function createSkillSchema(skill: {
  name: string;
  description: string;
  url: string;
  datePublished: Date;
  license: string;
  inLanguage: string;
  author: { name: string; url?: string };
}): WithContext<SoftwareSourceCode> {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: skill.name,
    description: skill.description,
    url: skill.url,
    datePublished: skill.datePublished.toISOString(),
    inLanguage: skill.inLanguage,
    // Note: schema.org's SoftwareSourceCode carries no softwareVersion (only
    // SoftwareApplication does), so the version lives on the listing page,
    // where it renders as `v{version}`.
    // SPDX URL for the licence the collection ships today; schema.org accepts
    // a plain string too, so any other value passes through unchanged.
    license:
      skill.license.trim().toUpperCase() === 'MIT'
        ? 'https://spdx.org/licenses/MIT.html'
        : skill.license,
    author: {
      '@type': 'Person',
      name: skill.author.name,
      ...(skill.author.url ? { url: skill.author.url } : {}),
    },
  };
}

/**
 * Create FAQPage schema
 */
export function createFAQSchema(
  faqs: Array<{ question: string; answer: string }>
): WithContext<FAQPage> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
