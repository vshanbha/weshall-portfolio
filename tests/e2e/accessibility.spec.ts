import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * WCAG 2.2 AA checks (see `skills/accessibility`).
 *
 * axe covers what is mechanically checkable: colour contrast, names/roles/
 * values, landmarks, heading structure, target size. Keyboard focus order and
 * screen-reader behaviour remain manual Gate B checks — a green run here is a
 * technical check, not a full accessibility audit.
 *
 * Both themes are scanned because the tokens differ per theme (the accent pill
 * on the home page, for instance, failed only when checked against each
 * background it is actually rendered on).
 */

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

const PAGES = [
  '/en',
  '/en/about',
  '/en/blog',
  '/en/blog/agents-for-non-coding-work/',
  '/en/blog/bye-bye-wordpress-part-1/',
  '/en/blog/how-this-site-was-built/',
  '/en/blog/how-to-choose-your-next-tech-stack/',
  '/en/blog/oops-i-deleted-it-again/',
  '/en/blog/open-source-wispr-flow-alternatives-shortlist/',
  '/en/blog/run-further-than-a-marathon/',
  '/en/blog/solr-zookeeper-scaling-guidelines/',
  '/en/blog/stackoverflow-eulogy/',
  '/en/blog/test-driving-hex-first-impressions/',
  '/en/blog/to-build-or-not-to-build/',
  '/en/blog/zeroclaw-personal-ai-assistant/',
  '/en/contact',
  '/en/datenschutz',
  '/en/impressum',
  '/en/services',
  '/en/skills',
  // German locale — published alongside English; blog posts stay English-only
  // (the index itself is localised and listed below).
  '/de',
  '/de/about',
  '/de/blog',
  '/de/contact',
  '/de/philosophy',
  '/de/services',
  '/de/skills',
  // Locale-less routes are meta-refresh stubs; this one is a real rendered page.
  '/404.html',
];

function report(violations: Awaited<ReturnType<AxeBuilder['analyze']>>['violations']): string {
  return violations
    .map(
      (violation) =>
        `${violation.id} [${violation.impact ?? 'unknown'}] ${violation.help}\n` +
        violation.nodes
          .slice(0, 5)
          .map((node) => `    ${node.target.join(' ')} — ${node.html.slice(0, 200)}`)
          .join('\n')
    )
    .join('\n');
}

async function scan(page: import('@playwright/test').Page, selector?: string) {
  const builder = new AxeBuilder({ page }).withTags(WCAG_TAGS);
  if (selector) builder.include(selector);
  return builder.analyze();
}

for (const path of PAGES) {
  test(`meets WCAG 2.2 AA — ${path}`, async ({ page }) => {
    await page.goto(path);
    expect(report((await scan(page)).violations), 'light theme').toBe('');

    await page.emulateMedia({ colorScheme: 'dark' });
    await page.reload();
    expect(report((await scan(page)).violations), 'dark theme').toBe('');
  });
}

// The stacked-card layout only exists below 768px, so the desktop scans above
// never exercise its stacked restyle. Scan one table-heavy article at phone width too.
test('meets WCAG 2.2 AA — Hex scorecards at phone width', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/en/blog/test-driving-hex-first-impressions/');
  expect(report((await scan(page, '.prose')).violations), 'light theme').toBe('');

  await page.emulateMedia({ colorScheme: 'dark' });
  await page.reload();
  expect(report((await scan(page, '.prose')).violations), 'dark theme').toBe('');
});
