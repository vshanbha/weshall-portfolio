import { test, expect } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse as parseYaml } from 'yaml';
// No '@' alias in playwright.config.ts — use the relative path.
import { defaultLocale, intlDateTags, type Locale } from '../../src/i18n/config';
import siteConfig from '../../src/config/site.config';

// Expected rendered-date shapes per the shared intlDateTags tags (British
// English rule, docs/STANDARDS.md): "17 Dec 2026" / "17. Dez. 2026".
const dateShapes: Record<string, RegExp> = {
  'en-GB': /^\d{1,2} [A-Z][a-z]{2} \d{4}$/,
  'de-DE': /^\d{1,2}\. \S+ \d{4}$/,
};
// Defensive: Node 24's ICU emits plain spaces today, but other ICU builds
// can use NBSP/NNBSP as date separators — normalise before comparing shapes.
const normaliseDate = (text: string) =>
  text.split(String.fromCharCode(0x00a0)).join(' ').split(String.fromCharCode(0x202f)).join(' ');

test.describe('Pages', () => {
  test('home page loads with correct branding', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Build what matters.' }).first()).toBeVisible();
    await expect(page.locator('body')).toContainText('We Shall Build');
  });

  test('about page loads', async ({ page }) => {
    await page.goto('/en/about');
    await expect(page.getByRole('heading', { name: 'Vishal Shanbhag' })).toBeVisible();
    await expect(page.locator('body')).toContainText(/Mumbai|How I build/i);
  });

  test('contact page loads', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.getByRole('heading', { name: /Reach out/i })).toBeVisible();
    await expect(page.locator('body')).toContainText(/Fifteen minutes with a founder-engineer/i);
    await expect(page.locator('body')).toContainText(/LinkedIn|Upwork/i);
  });

  test('blog page loads and shows articles', async ({ page }) => {
    await page.goto('/blog');
    await expect(
      page.getByRole('heading', { name: 'Learnings and Engineering Philosophy' })
    ).toBeVisible();
  });

  test('services page loads', async ({ page }) => {
    await page.goto('/services');
    await expect(
      page.getByRole('heading', { name: /Some decisions cost you when you get them wrong/i })
    ).toBeVisible();
    await expect(page.locator('body')).toContainText(/How I work|What I have learned/i);
  });

  test('skills page loads', async ({ page }) => {
    // Resolved from the collection the way each page resolves it: flat .md
    // files parsed with `yaml` (the repo's devDependency), so `# comments`,
    // quotes and apostrophes in `name` behave like the loader. The leading
    // BOM strip mirrors the loader's anchored tolerance (byte 0 only);
    // dotfiles are skipped because the `*.md` glob loader (tinyglobby,
    // `dot` off) skips them too. Dates normalise to the same UTC ISO day
    // the page's <time datetime> carries: an offset timestamp shifts the day
    // exactly as z.coerce.date() does, while the YAML 1.1 space form
    // (`2026-12-17 14:00:00`) parses local here but UTC under the loader's
    // `yaml` timestamp tag — a day's disagreement fails loudly, never
    // silently. (The loader also accepts a fence after whitespace and TOML
    // `+++`; those diverge loudly as well.)
    const skillsDir = join(process.cwd(), 'src', 'content', 'skills');
    const bom = String.fromCharCode(0xfeff);
    const isoDay = (value: unknown): string => {
      const parsed = new Date(String(value));
      return Number.isNaN(parsed.valueOf()) ? '' : parsed.toISOString().slice(0, 10);
    };
    const skillEntries = readdirSync(skillsDir)
      .filter((file) => file.endsWith('.md') && !file.startsWith('.'))
      .map((file) => {
        const raw = readFileSync(join(skillsDir, file), 'utf8').replace(new RegExp('^' + bom), '');
        const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
        const parsed = frontmatter ? parseYaml(frontmatter) : null;
        const data = (parsed ?? {}) as Record<string, unknown>;
        return {
          name: typeof data.name === 'string' ? data.name : '',
          locale: typeof data.locale === 'string' && data.locale ? data.locale : defaultLocale,
          publishedAt: isoDay(data.publishedAt),
          draft: data.draft === true,
        };
      });
    // Staged skills (draft: true) never render — the page filters them before
    // the locale fallback, the raw-URL guard and the JSON-LD (user ruling
    // 2026-12-18). Expectations are built from published entries only, and
    // each staged name is asserted absent from the page below.
    const publishedEntries = skillEntries.filter((entry) => !entry.draft);
    const stagedEntries = skillEntries.filter((entry) => entry.draft);

    // Vacuity guard: an empty published set would compare [] to [] below.
    expect(publishedEntries.length).toBeGreaterThan(0);

    const englishEntries = publishedEntries.filter((entry) => entry.locale === defaultLocale);
    const germanEntries = publishedEntries.filter((entry) => entry.locale === 'de');
    // Names pair each card to its entry below, so they must be unique within
    // the set a page renders — an English entry and its German counterpart
    // may share a display name, since they render on different pages.
    for (const entries of [englishEntries, germanEntries]) {
      expect(
        new Set(entries.map((entry) => entry.name)).size,
        'skill names must be unique per locale: cards pair to entries by name'
      ).toBe(entries.length);
    }
    // /skills always renders English entries; /de/skills renders German ones
    // or falls back to English when the collection has none (index.astro).
    // Only the fallback branch has data today — the sorted equality below is
    // what catches a hardcoded `lang="en"` once a `de` entry exists.
    const expectedEnglish = englishEntries;
    const expectedGerman = germanEntries.length > 0 ? germanEntries : englishEntries;

    // The date lives in a <time datetime> element, so the assertion reads the
    // ISO attribute instead of parsing prose, and nothing depends on how a
    // text engine treats <script> tags or middle dots.
    const readCards = () =>
      page.locator('main ul > li[lang]').evaluateAll((elements) =>
        elements.map((el) => {
          const time = el.querySelector('time');
          return {
            name: (el.querySelector('h2')?.textContent ?? '').trim(),
            lang: el.getAttribute('lang') ?? '',
            datetime: time?.getAttribute('datetime') ?? '',
            date: (time?.textContent ?? '').trim(),
          };
        })
      );
    // JSON-LD read through the DOM for the same reason. The count assertions
    // are plain expects on purpose: the page is static and zero-JS, so the
    // DOM is settled by the time goto resolves (no retry loop needed).
    const readSkillJsonLd = () =>
      page.evaluate(() =>
        Array.from(document.querySelectorAll('script[type="application/ld+json"]'))
          .map((script) => script.textContent ?? '')
          .filter((text) => text.includes('"@type":"SoftwareSourceCode"'))
          .map((text) => JSON.parse(text) as { inLanguage?: string })
      );

    // A staged skill's name must appear nowhere in the page text (cards and
    // prose). The JSON-LD side is covered by the count and language-contract
    // assertions below: Playwright's text engine skips <script> content, so
    // this loop cannot see into the JSON-LD blocks itself.
    const expectStagedAbsent = async () => {
      for (const staged of stagedEntries) {
        await expect(page.locator('body')).not.toContainText(staged.name);
      }
    };

    // Card lang and JSON-LD inLanguage must agree entry-for-entry and match
    // what the page resolved (German entries, or the default-locale
    // fallback), in both directions; each card pairs with ITS OWN frontmatter
    // entry by name — same skill, same date, same language (WCAG 3.1.2) —
    // never merely a date of the right shape.
    const assertLanguageContract = async (expected: (typeof skillEntries)[number][]) => {
      const cards = await readCards();
      const inLanguages = (await readSkillJsonLd()).map((schema) => schema.inLanguage ?? '');
      expect([...cards.map((card) => card.lang)].sort()).toEqual(
        [...expected.map((entry) => entry.locale)].sort()
      );
      expect(inLanguages).toEqual(cards.map((card) => card.lang));
      for (const card of cards) {
        const own = expected.find((entry) => entry.name === card.name);
        expect(own, `no frontmatter entry for "${card.name}"`).toBeDefined();
        expect(card.datetime, `datetime for "${card.name}"`).toMatch(/^\d{4}-\d{2}-\d{2}T/);
        expect(card.datetime.slice(0, 10)).toBe(own!.publishedAt);
        const shape = dateShapes[intlDateTags[card.lang as Locale]];
        expect(shape, `no date shape registered for "${card.lang}"`).toBeDefined();
        expect(normaliseDate(card.date)).toMatch(shape!);
      }
    };

    await page.goto('/skills');
    await expect(page.getByRole('heading', { name: 'AI Agent skills' })).toBeVisible();
    await expectStagedAbsent();
    await expect(page.getByRole('link', { name: /SKILL.md/ }).first()).toBeVisible();
    // One SoftwareSourceCode JSON-LD per rendered skill
    expect((await readSkillJsonLd()).length).toBe(expectedEnglish.length);
    await assertLanguageContract(expectedEnglish);

    await page.goto('/de/skills');
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await expectStagedAbsent();
    expect((await readSkillJsonLd()).length).toBe(expectedGerman.length);
    await assertLanguageContract(expectedGerman);
  });

  test('navigation links work', async ({ page }) => {
    await page.goto('/en/');
    const links = [
      { href: '/en/', label: 'We Shall Build' },
      { href: '/en/blog/', label: 'Blog' },
      { href: '/en/services/', label: 'What I do' },
      { href: '/en/about/', label: 'About' },
      { href: '/en/contact/', label: 'Contact' },
    ];
    for (const link of links) {
      await page.getByRole('link', { name: link.label }).first().click();
      await expect(page).toHaveURL(new RegExp(link.href.replace(/\/$/, '(/)?$')));
    }
    // Ruling 2026-12-17: the skills page stays out of the navigation —
    // discoverable via llms.txt, the sitemap and the footer's Agent-skills
    // link (whose label differs, so exact matching here is deliberate).
    await page.goto('/en/');
    await expect(page.getByRole('link', { name: 'Skills', exact: true })).toHaveCount(0);
  });

  test('404 page shows for unknown routes', async ({ page }) => {
    await page.goto('/nonexistent-page');
    await expect(page.locator('body')).toContainText('404');
  });
});

test.describe('Root-Level Redirects', () => {
  test('/ serves a transparent redirect: JS-first with meta refresh fallback', async ({ page }) => {
    const response = await page.request.get('/');
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).not.toContain('<title>Redirecting');
    expect(html).toContain('<script');
    expect(html).toMatch(
      new RegExp(`http-equiv="refresh"\\s+content="[12];url=/${defaultLocale}/`)
    );
  });

  const redirects = [
    '/about',
    '/contact',
    '/services',
    '/skills',
    '/blog',
    '/impressum',
    '/datenschutz',
    '/philosophy',
  ].map((from) => ({ from, to: `/${defaultLocale}${from}` }));

  for (const { from, to } of redirects) {
    test(`${from} redirects to ${to}`, async ({ page }) => {
      const response = await page.goto(from);
      expect(response?.status()).toBe(200);
      await expect(page).toHaveURL(new RegExp(to.replace(/\/$/, '') + '/?$'));
      await expect(page.locator('body')).toContainText('We Shall Build');
    });
  }

  test('blog detail pages redirect with JS and a meta-refresh fallback', async ({ page }) => {
    const response = await page.request.get('/blog/zeroclaw-personal-ai-assistant');
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toContain('<title>Redirecting...</title>');
    expect(html).toMatch(
      new RegExp(
        `http-equiv="refresh"\\s+content="[12];url=/${defaultLocale}/blog/zeroclaw-personal-ai-assistant`
      )
    );
  });
});

test.describe('Locale pages', () => {
  test('/en/about returns 200', async ({ page }) => {
    const response = await page.goto('/en/about');
    expect(response?.status()).toBe(200);
    await expect(page.locator('body')).toContainText(/Origin|Mumbai/i);
  });

  test('/en/contact returns 200', async ({ page }) => {
    const response = await page.goto('/en/contact');
    expect(response?.status()).toBe(200);
    await expect(page.locator('body')).toContainText(/LinkedIn|Upwork/i);
  });

  test('/en/blog returns 200', async ({ page }) => {
    const response = await page.goto('/en/blog');
    expect(response?.status()).toBe(200);
  });

  test('/en/services returns 200', async ({ page }) => {
    const response = await page.goto('/en/services');
    expect(response?.status()).toBe(200);
  });
});

test.describe('German locale', () => {
  test('/de/ returns 200 with German content and lang=de', async ({ page }) => {
    const response = await page.goto('/de/');
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    // Brand voice stays English in every locale: tagline and hero lead-in.
    await expect(page.locator('body')).toContainText('Build what matters.');
    await expect(page.locator('body')).toContainText('From circuit board to boardroom.');
    await expect(page.locator('body')).not.toContainText('Bauen Sie, was zählt');
    // Client quotes stay in the language they were provided in (all current
    // ones are English): the verbatim quote renders, and a German rendering
    // must not return.
    await expect(page.locator('body')).toContainText(
      'Vishal helped us make the right build vs. buy decision'
    );
    await expect(page.locator('body')).not.toContainText('Vishal hat uns geholfen');
    // Owner decision: the German homepage leads with the BauAI testimonial.
    await expect(page.locator('main [data-vtab-trigger]').first()).toContainText('BauAI');
    await expect(page.getByRole('link', { name: 'Gespräch vereinbaren' }).first()).toBeVisible();
  });

  test('/de/about returns 200 with German content', async ({ page }) => {
    const response = await page.goto('/de/about');
    expect(response?.status()).toBe(200);
    await expect(page.locator('body')).toContainText('Wie ich baue');
  });

  test('/de/services returns 200 with German nav label', async ({ page }) => {
    const response = await page.goto('/de/services');
    expect(response?.status()).toBe(200);
    await expect(page.locator('body')).toContainText('Was ich mache');
  });

  test('/de/contact returns 200', async ({ page }) => {
    const response = await page.goto('/de/contact');
    expect(response?.status()).toBe(200);
    await expect(page.locator('body')).toContainText('Kontakt');
  });

  test('German nav, footer and hero link Blog to /de/blog/', async ({ page }) => {
    await page.goto('/de/about');
    await expect(page.locator('header a[href="/de/blog/"]').first()).toBeVisible();
    await expect(page.locator('footer a[href="/de/blog/"]').first()).toBeVisible();
    await page.goto('/de/');
    await expect(page.getByRole('link', { name: 'Neueste Artikel lesen' }).first()).toHaveAttribute(
      'href',
      '/de/blog/'
    );
  });

  test('/de/blog serves German chrome with a notice listing the English posts', async ({
    page,
  }) => {
    const response = await page.goto('/de/blog');
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await expect(page.locator('body')).toContainText(
      'Hinweis: Der Blog ist bis auf Weiteres nur auf Englisch.'
    );
    // Every listed post links to its English detail page …
    expect(await page.locator('a[href^="/en/blog/"]').count()).toBeGreaterThan(0);
    // … and never to a German post URL that does not exist.
    // The nav/footer/switcher links to the German blog index are
    // slash-terminated ('/de/blog/') and match the prefix above; exclude
    // them — the assertion is about German ARTICLE pages, which don't exist.
    await expect(page.locator('a[href^="/de/blog/"]:not([href="/de/blog/"])')).toHaveCount(0);
  });

  test('/de/blog hreflang advertises the en and de index pair', async ({ page }) => {
    await page.goto('/de/blog');
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
      'href',
      /\/en\/blog\//
    );
    await expect(page.locator('link[rel="alternate"][hreflang="de"]')).toHaveAttribute(
      'href',
      /\/de\/blog\//
    );
  });

  test('/de/philosophy keeps the imperative one-liners in English', async ({ page }) => {
    const response = await page.goto('/de/philosophy');
    expect(response?.status()).toBe(200);
    await expect(page.locator('body')).toContainText('We shall ask WHY before we ask HOW.');
    await expect(page.locator('body')).toContainText('Meister Oogway');
    await expect(page.locator('body')).not.toContainText('Wir fragen WARUM');
  });

  test('/de/philosophy serves all ten commandments', async ({ page }) => {
    const response = await page.goto('/de/philosophy');
    expect(response?.status()).toBe(200);
    // The German variant must carry all ten "We shall …" headings, in source
    // order — it previously shipped nine while claiming "Zehn Regeln".
    const headings = await page.locator('h2').allInnerTexts();
    const commandments = headings.filter((text) => text.startsWith('We shall'));
    expect(commandments).toHaveLength(10);
  });

  test('/de/about keeps commandment one-liners in English with German detail', async ({ page }) => {
    await page.goto('/de/about');
    await expect(page.locator('body')).toContainText('We shall build for outcomes, not features.');
    await expect(page.locator('body')).toContainText('rückwärts vom Ergebnis');
    await expect(page.locator('body')).not.toContainText('Wir bauen für Ergebnisse');
  });

  test('language switcher on an English blog post sends German to /de/blog', async ({ page }) => {
    await page.goto('/en/blog/how-this-site-was-built');
    await expect(page.locator('#language-switcher-menu a[href="/de/blog/"]')).toHaveCount(1);
    await expect(page.locator('#language-switcher-menu a[href="/de/"]')).toHaveCount(0);
  });
});

test.describe('Mobile header (slim viewports)', () => {
  const cases = [
    { locale: 'en', cta: "Let's talk" },
    { locale: 'de', cta: 'Gespräch vereinbaren' },
  ];

  for (const { locale, cta } of cases) {
    test(`${locale}: menu button stays visible and uncovered at 320px`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 568 });
      await page.goto(`/${locale}/`);

      // The menu button must fit inside the viewport — the header row must not
      // push it past the right edge (the wider German labels used to).
      const menuButton = page.getByRole('button', { name: 'Toggle menu' });
      await expect(menuButton).toBeVisible();
      const box = await menuButton.boundingBox();
      if (!box) throw new Error('menu button has no bounding box');
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(320);

      // Nothing else may sit on top of the menu button.
      const uncovered = await menuButton.evaluate((btn) => {
        const r = btn.getBoundingClientRect();
        const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
        return btn.contains(hit);
      });
      expect(uncovered).toBe(true);

      // The header row must not cause horizontal page overflow.
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow).toBeLessThanOrEqual(0);

      // The CTA leaves the top bar on slim viewports but stays reachable in the menu.
      await menuButton.click();
      await expect(
        page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: cta })
      ).toBeVisible();
    });
  }
});

test.describe('Home Page Features', () => {
  test('shows brand-led hero with bridge sentence and two CTAs', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('Build what matters.').first()).toBeVisible();
    await expect(page.getByText('For founders and technical leads').first()).toBeVisible();
    await expect(page.getByRole('link', { name: "Let's talk" }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Talk to me' })).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'Read the latest' })).toBeVisible();
    await expect(page.locator('body')).toContainText('Vishal Shanbhag');
    await expect(page.getByText('From circuit board to boardroom.')).toBeVisible();
    await expect(
      page.getByText(
        'Hardware foundations. Enterprise software. AI agents, from demo to production.'
      )
    ).toBeVisible();
    await expect(page.getByText('Fintech · SaaS · Climate Tech')).toBeVisible();
    await expect(page.getByRole('link', { name: /About me/i })).toBeVisible();
  });

  test('renders three engagement story cards', async ({ page }) => {
    await page.goto('/');
    await expect(
      page.getByText('Talked a team out of building, and it saved the launch')
    ).toBeVisible();
    await expect(
      page.getByText('From 40% to 95% compliance on a system banks actually run')
    ).toBeVisible();
    await expect(
      page.getByText('Led a serverless evaluation years before it went mainstream')
    ).toBeVisible();
    await expect(page.getByText('BlueMoney').first()).toBeVisible();
    await expect(page.getByText('HDFC Life').first()).toBeVisible();
    await expect(page.getByText('Short-term lending, Nigeria')).toBeVisible();
    await expect(page.getByText('Enterprise email processing, global banking')).toBeVisible();
  });

  test('renders testimonials section with 5 clients', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('What clients say')).toBeVisible();
    const companies = ['BlueMoney', 'Ourish', 'PowerMarket', 'Sable International', 'BauAI'];
    for (const company of companies) {
      await expect(page.getByRole('tab', { name: company })).toBeVisible();
    }
  });

  test('testimonials show quote when tab selected', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-vtab-trigger="powermarket"]').click();
    await expect(
      page.locator('.vtabs-content-desktop [data-tab-content="powermarket"]')
    ).toBeVisible();
    await expect(
      page.locator('.vtabs-content-desktop [data-tab-content="powermarket"] blockquote')
    ).toContainText(/phenomenal resource/);
    await expect(
      page.locator('.vtabs-content-desktop [data-tab-content="powermarket"] a[href*="linkedin"]')
    ).toBeVisible();
  });

  test('client logomark links to the company website', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-vtab-trigger="powermarket"]').click();
    const panel = page.locator('.vtabs-content-desktop [data-tab-content="powermarket"]');
    await expect(panel).toBeVisible();
    const markLink = panel.getByRole('link', { name: 'PowerMarket logo' });
    await expect(markLink).toHaveCount(1);
    await expect(markLink).toHaveAttribute('href', 'https://powermarket.net/');
  });

  test('client logomark link keeps its name in dark mode', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    await page.locator('[data-vtab-trigger="bauai"]').click();
    const panel = page.locator('.vtabs-content-desktop [data-tab-content="bauai"]');
    await expect(panel.getByRole('link', { name: 'BauAI logo' })).toBeVisible();
  });

  test('a client without a logomark renders no mark link', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-vtab-trigger="sable"]').click();
    const panel = page.locator('.vtabs-content-desktop [data-tab-content="sable"]');
    await expect(panel).toBeVisible();
    await expect(panel.getByRole('link', { name: 'Sable International logo' })).toHaveCount(0);
  });
});

test.describe('About Page Features', () => {
  test('displays portrait image', async ({ page }) => {
    await page.goto('/en/about');
    const portrait = page.locator('img[alt="Vishal Shanbhag"]');
    await expect(portrait).toBeVisible();
  });

  test('shows all five narrative sections', async ({ page }) => {
    await page.goto('/en/about');
    await expect(page.getByRole('heading', { name: /^How I build$/i }).first()).toBeVisible();
    await expect(page.getByRole('heading', { name: /^What I believe$/i }).first()).toBeVisible();
    await expect(page.getByRole('heading', { name: /The career arc, briefly/i })).toBeVisible();
    await expect(
      page.getByRole('heading', { name: /Speaking, writing, mentorship/i })
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: /Off the clock/i })).toBeVisible();
  });

  test('displays set A of three commandments with tie lines and full-ten link', async ({
    page,
  }) => {
    await page.goto('/en/about');
    const setA = [
      'We shall ask WHY before we ask HOW.',
      'We shall build for outcomes, not features.',
      'We shall prototype before we commit.',
    ];
    for (const title of setA) {
      await expect(page.getByText(title)).toBeVisible();
    }
    await expect(
      page.getByText(
        'Every engagement opens here, before anyone says how: why build this, why now, who for'
      )
    ).toBeVisible();
    const fullTen = page.getByRole('link', { name: 'The way we build →' });
    await expect(fullTen).toBeVisible();
    await expect(fullTen).toHaveAttribute('href', '/en/philosophy/');
    // The other seven are no longer on About — they moved to the philosophy page.
    await expect(page.getByText('We shall deploy what works.')).toHaveCount(0);
  });

  test('career arc mentions Inbotiqa and BauAI', async ({ page }) => {
    await page.goto('/en/about');
    await expect(page.locator('body')).toContainText(/Inbotiqa/);
    await expect(page.locator('body')).toContainText(/BauAI/);
  });

  test('philosophy page shows all ten commandments with companion link', async ({ page }) => {
    await page.goto('/en/philosophy');
    const commandments = [
      'We shall ask WHY before we ask HOW.',
      'We shall build for outcomes, not features.',
      'We shall build by principles, not by whim.',
      'We shall keep it simple and stupid.',
      'We shall prototype before we commit.',
      'We shall build with grit, spit, and a whole lot of duct tape.',
      'We shall deploy what works.',
      'We shall learn from failures.',
      'We shall rise after every hit.',
      'We shall run further than a marathon.',
    ];
    for (const title of commandments) {
      await expect(page.getByText(title)).toBeVisible();
    }
    const link = page.locator('a[href*="/blog/run-further-than-a-marathon/"]');
    await expect(link).toBeVisible();
    await expect(link).toHaveText('Read the full analogy');
  });

  test('shows select articles list', async ({ page }) => {
    await page.goto('/en/about');
    await expect(page.getByRole('heading', { name: 'Select articles' })).toBeVisible();
    await expect(page.locator('body')).toContainText(/JavaPro/);
  });

  test('has "let\'s talk" closing CTA', async ({ page }) => {
    await page.goto('/en/about');
    await expect(page.locator('body')).toContainText(
      "If you have an idea that needs software to give it life, let's talk."
    );
  });
});

test.describe('Services Page Features', () => {
  test('shows hero and how I work section', async ({ page }) => {
    await page.goto('/services');
    await expect(
      page.getByRole('heading', { name: /Some decisions cost you when you get them wrong/i })
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: /How I work/i })).toBeVisible();
    await expect(page.getByText(/free fifteen-minute conversation/i).first()).toBeVisible();
    await expect(page.getByText(/figure out together/i)).toBeVisible();
  });

  test('has unified primary CTA', async ({ page }) => {
    await page.goto('/services');
    const ctas = page.getByRole('link', { name: "Let's talk" });
    await expect(ctas.first()).toBeVisible();
    await expect(ctas.last()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Talk to me' })).toHaveCount(0);
    await expect(
      page.getByRole('heading', { name: 'It starts with a conversation.' })
    ).toBeVisible();
    await expect(page.getByText(/And it goes as far as the problem needs/)).toBeVisible();
    await expect(page.getByText(/a short working sprint/)).toBeVisible();
  });
});

test.describe('CTA unification and copy guardrails (issue #21)', () => {
  const pages = ['/', '/en/about', '/en/contact', '/en/services'];
  const banned = ['Talk to me', 'Start a Conversation', 'Book a Session', 'Get in touch'];

  for (const path of pages) {
    test(`no banned CTA labels on ${path}`, async ({ page }) => {
      await page.goto(path);
      for (const label of banned) {
        await expect(page.getByRole('link', { name: label })).toHaveCount(0);
        await expect(page.getByRole('button', { name: label })).toHaveCount(0);
      }
      // Gate B round-1 nit: role assertions only catch CTAs — a ban label
      // reintroduced as prose must fail the suite too. Word boundaries stop
      // benign substrings ("talk to mentors") from false-positiving.
      await expect(page.locator('body')).not.toContainText(
        /\btalk to me\b|\bstart a conversation\b|\bbook a session\b|\bget in touch\b/i
      );
    });
  }

  test('bridge carries the consequence framing, not the banned abstraction', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('body')).not.toContainText(/senior engineering judgement/i);
    await expect(page.locator('body')).toContainText(
      'whose consequences are paid in time and money'
    );
  });

  test('footer carries the wedge, not the title salad', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    await expect(footer).toContainText('facing the decisions that cost time and money');
    await expect(footer).not.toContainText('Senior Java Architect, Startup CTO');
  });
});

test.describe('Blog Detail', () => {
  test('blog article detail page returns 404 for unknown slug', async ({ page }) => {
    await page.goto('/blog/nonexistent-article');
    await expect(page.locator('body')).toContainText('404');
  });
});

test.describe('Blog Article SEO', () => {
  const articlePath = '/en/blog/how-this-site-was-built';

  test('article page has standard CTA with software architect', async ({ page }) => {
    await page.goto(articlePath);
    const cta = page.locator('text=senior software architect');
    await expect(cta).toBeVisible();
    // Case-sensitive: the page's prose link is lowercase; header/mobile CTAs are "Let's talk".
    // "Let's talk" links go directly to the booking URL (siteConfig.bookingUrl), not the internal contact page.
    const links = page
      .locator(`a[href="${siteConfig.bookingUrl}"]`)
      .filter({ hasText: /let's talk/ });
    await expect(links).not.toHaveCount(0);
    await expect(links.first()).toBeVisible();
  });

  test('hero image renders without caption when heroCaption not set', async ({ page }) => {
    await page.goto(articlePath);
    const heroImage = page.locator('header img[alt*="PageSpeed"]');
    await expect(heroImage).toBeVisible();
    const caption = page.locator('header p.italic.text-center');
    await expect(caption).toHaveCount(0);
  });

  test('hero image renders caption when heroCaption is set', async ({ page }) => {
    await page.goto('/en/blog/run-further-than-a-marathon');
    const heroImage = page.locator('header img[alt*="Forrest"]');
    await expect(heroImage).toBeVisible();
    const caption = page.locator('[data-testid="hero-caption"]');
    await expect(caption).toBeVisible();
    await expect(caption).toContainText('Forrest running through Monument Valley');
  });

  test('article page shows reading time based on content length', async ({ page }) => {
    await page.goto(articlePath);
    const readingTime = page.locator('header span', { hasText: 'min read' });
    await expect(readingTime).toBeVisible();
    const text = await readingTime.textContent();
    const minutes = parseInt(text);
    expect(minutes).toBeGreaterThanOrEqual(1);
  });

  test('BlogPosting JSON-LD has correct URL and @type', async ({ page }) => {
    await page.goto(articlePath);
    await expect(page.locator('script[type="application/ld+json"]').first()).toBeAttached();
    const blogPosting = await page.evaluate(() => {
      const scripts = document.querySelectorAll('script[type="application/ld+json"]');
      for (const script of scripts) {
        try {
          const parsed = JSON.parse(script.textContent || '');
          if (parsed['@type'] === 'BlogPosting') return parsed;
        } catch {
          /* ignore parse errors */
        }
      }
      return null;
    });
    expect(blogPosting).not.toBeNull();
    expect(blogPosting!['url']).toContain('/en/blog/how-this-site-was-built/');
    expect(blogPosting!['url']).not.toContain('undefined');
    expect(blogPosting!['mainEntityOfPage']['@id']).toContain('/en/blog/how-this-site-was-built/');
  });

  test('hreflang tags point to article URL, not blog index', async ({ page }) => {
    await page.goto(articlePath);
    const hreflang = page.locator('link[rel="alternate"][hreflang="en"]');
    await expect(hreflang).toHaveAttribute('href', /\/en\/blog\/how-this-site-was-built\//);
    const href = await hreflang.getAttribute('href');
    expect(href).not.toBe('http://localhost:4321/en/blog');
    // Detail pages advertise the default locale only — no German alternate.
    await expect(page.locator('link[rel="alternate"][hreflang="de"]')).toHaveCount(0);
  });

  test('exactly one canonical tag per page', async ({ page }) => {
    await page.goto(articlePath);
    const canonicals = page.locator('link[rel="canonical"]');
    await expect(canonicals).toHaveCount(1);
    const href = await canonicals.first().getAttribute('href');
    expect(href).toMatch(/\/en\/blog\/how-this-site-was-built\/?$/);
  });

  test('og:locale is en_GB', async ({ page }) => {
    await page.goto(articlePath);
    const ogLocale = page.locator('meta[property="og:locale"]');
    await expect(ogLocale).toHaveAttribute('content', 'en_GB');
  });

  test('breadcrumb JSON-LD terminal item has article URL', async ({ page }) => {
    await page.goto(articlePath);
    await expect(page.locator('script[type="application/ld+json"]').first()).toBeAttached();
    const breadcrumb = await page.evaluate(() => {
      const scripts = document.querySelectorAll('script[type="application/ld+json"]');
      for (const script of scripts) {
        try {
          const parsed = JSON.parse(script.textContent || '');
          if (parsed['@type'] === 'BreadcrumbList') return parsed;
        } catch {
          /* ignore parse errors */
        }
      }
      return null;
    });
    expect(breadcrumb).not.toBeNull();
    const items = breadcrumb!['itemListElement'] as Array<{ name: string; item: string }>;
    const lastItem = items[items.length - 1];
    expect(lastItem['item']).toMatch(/\/en\/blog\/how-this-site-was-built\/?$/);
  });
});

test.describe('Legal Pages', () => {
  test('impressum page loads with required information', async ({ page }) => {
    await page.goto('/en/impressum');
    await expect(page.locator('body')).toContainText('Impressum');
    await expect(page.locator('body')).toContainText(/Vishal Shanbhag|Ortshofstraße/);
    await expect(page.locator('body')).toContainText(/contact@weshall\.build/);
  });

  test('datenschutz page loads with privacy information', async ({ page }) => {
    await page.goto('/en/datenschutz');
    await expect(page.locator('body')).toContainText('Datenschutzerklärung');
    await expect(page.locator('body')).toContainText(/GitHub\.Inc|DSGVO/);
  });

  test('footer shows impressum and datenschutz links', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    await expect(footer.getByRole('link', { name: 'Impressum' })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'Datenschutz' })).toBeVisible();
  });
});

test.describe('Layout Structure', () => {
  const pages = ['/', '/en/about', '/en/contact', '/en/blog', '/en/services'];

  for (const path of pages) {
    test(`header renders on ${path}`, async ({ page }) => {
      await page.goto(path);
      const header = page.getByRole('banner');
      await expect(header).toBeVisible();
      await expect(header.getByRole('link', { name: 'We Shall Build' })).toBeVisible();
    });

    test(`footer renders on ${path}`, async ({ page }) => {
      await page.goto(path);
      const footer = page.locator('footer');
      await expect(footer).toBeVisible();
    });
  }

  test('footer GitHub link points to user profile', async ({ page }) => {
    await page.goto('/');
    const githubLink = page.locator('footer a[href*="github.com"]');
    await expect(githubLink).toBeVisible();
    await expect(githubLink).toHaveAttribute('href', /github\.com\/vshanbha/);
  });
});
