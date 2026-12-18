# Changelog

## [v0.6.2] - 2026-12-18

The AI Agent skills release. Everything since v0.6.1 ships as one range: the skills collection and listing pages with their raw `SKILL.md` files, an author card under every article, a title-case pass over the published headings, the Wispr Flow and Hex test-drive articles with their data graphics, the brand-identity export, and the Gate B hardening rounds behind the JSON-LD, date and locale work. The skills page then left the menus on a personal-site ruling, staying discoverable through `llms.txt`, the sitemap and a footer link.

### Features

- AI Agent skills page: a `skills` content collection rendered at `/en/skills` and `/de/skills` with OG cards, skills JSON-LD, a build-time guard that every entry's raw `SKILL.md` exists under `public/skills/`, an MIT licence carve-out for the published skills, and a `draft` flag that stages the ai-attribution-log skill — in the repository, out of the listing and JSON-LD, its raw `SKILL.md` still serving — until it goes public ([`fa394bb`](https://github.com/vshanbha/weshall-portfolio/commit/fa394bb), [`b9151db`](https://github.com/vshanbha/weshall-portfolio/commit/b9151db), [`372a217`](https://github.com/vshanbha/weshall-portfolio/commit/372a217), [`7554da6`](https://github.com/vshanbha/weshall-portfolio/commit/7554da6), [`f0ac64f`](https://github.com/vshanbha/weshall-portfolio/commit/f0ac64f), [`7a5009f`](https://github.com/vshanbha/weshall-portfolio/commit/7a5009f))
- The skills page leaves the navbar and the footer nav on the personal-site ruling of 2026-12-17, kept discoverable by a new `llms.txt` Key-pages entry and an Agent-skills link in the footer's transparency row ([`9c8346f`](https://github.com/vshanbha/weshall-portfolio/commit/9c8346f))
- Author card under every article: photo, one-line bio and an About link (user ruling 2026-12-17) ([`4cd8685`](https://github.com/vshanbha/weshall-portfolio/commit/4cd8685))
- Article author cards resolve per-author photo, bio and outbound link from the data-only `authors` collection: a guest entry supplies its own bio and outbound link ("More about {author}", external, http(s)-enforced `url`) plus a photo when present — the portrait carries a decorative alt so the adjacent name is announced once; the owner's card keeps the fixed portrait, translated bio and About link, and an article naming an unknown, duplicate or owner-named entry fails the build ([`49a91dc`](https://github.com/vshanbha/weshall-portfolio/commit/49a91dc), [`2b922a7`](https://github.com/vshanbha/weshall-portfolio/commit/2b922a7), [`15575c1`](https://github.com/vshanbha/weshall-portfolio/commit/15575c1), [`8ed74b2`](https://github.com/vshanbha/weshall-portfolio/commit/8ed74b2), [`0d2f708`](https://github.com/vshanbha/weshall-portfolio/commit/0d2f708))
- Wide article tables render as labelled cards on mobile ([`608eefd`](https://github.com/vshanbha/weshall-portfolio/commit/608eefd))
- The Let's talk CTA moves from Calendly to the cal.com conversation link ([`4950575`](https://github.com/vshanbha/weshall-portfolio/commit/4950575))
- The PowerMarket testimonial gains its approved photo and logomark ([`671916a`](https://github.com/vshanbha/weshall-portfolio/commit/671916a))

### Bug Fixes

- JSON-LD and inline-script hardening: escaping for every inline JSON script, exact JSON-LD counts, the `relatedArticle` schema with unit coverage, and the skills JSON-LD ([`2f9d67d`](https://github.com/vshanbha/weshall-portfolio/commit/2f9d67d), [`f05244e`](https://github.com/vshanbha/weshall-portfolio/commit/f05244e), [`75720d0`](https://github.com/vshanbha/weshall-portfolio/commit/75720d0), [`b92571f`](https://github.com/vshanbha/weshall-portfolio/commit/b92571f), [`b4394b5`](https://github.com/vshanbha/weshall-portfolio/commit/b4394b5))
- Site-wide date rendering: `en-GB`/`de-DE` Intl tags, a UTC-pinned `formatDate`, `<time datetime>` in cards and the per-locale formatter backstops ([`115884e`](https://github.com/vshanbha/weshall-portfolio/commit/115884e), [`a563dbd`](https://github.com/vshanbha/weshall-portfolio/commit/a563dbd), [`a9c15e1`](https://github.com/vshanbha/weshall-portfolio/commit/a9c15e1), [`17249b1`](https://github.com/vshanbha/weshall-portfolio/commit/17249b1), [`919ce11`](https://github.com/vshanbha/weshall-portfolio/commit/919ce11), [`7f2b915`](https://github.com/vshanbha/weshall-portfolio/commit/7f2b915), [`f8d1d49`](https://github.com/vshanbha/weshall-portfolio/commit/f8d1d49), [`e989f31`](https://github.com/vshanbha/weshall-portfolio/commit/e989f31))
- Multi-row and colspan table headers handled by the article table plugin; the header rowspan sweep hardened ([`daf9d45`](https://github.com/vshanbha/weshall-portfolio/commit/daf9d45), [`d8c8c32`](https://github.com/vshanbha/weshall-portfolio/commit/d8c8c32), [`caab4d2`](https://github.com/vshanbha/weshall-portfolio/commit/caab4d2))
- Accessibility: lighter brand token on inverted footers, darker light-theme wordmark, pinned table roles on mobile cards, and guarded, named client-mark links ([`49ead2b`](https://github.com/vshanbha/weshall-portfolio/commit/49ead2b), [`2efd7aa`](https://github.com/vshanbha/weshall-portfolio/commit/2efd7aa), [`021dc6a`](https://github.com/vshanbha/weshall-portfolio/commit/021dc6a), [`7e36399`](https://github.com/vshanbha/weshall-portfolio/commit/7e36399), [`eaf6ddc`](https://github.com/vshanbha/weshall-portfolio/commit/eaf6ddc), [`c95136f`](https://github.com/vshanbha/weshall-portfolio/commit/c95136f))
- Word counting and reading time hardened across cards and article pages, with guards, a Node-range test and the export-shaped prose checks ([`8dc20ff`](https://github.com/vshanbha/weshall-portfolio/commit/8dc20ff), [`23b7d03`](https://github.com/vshanbha/weshall-portfolio/commit/23b7d03), [`e87ff71`](https://github.com/vshanbha/weshall-portfolio/commit/e87ff71), [`7c33b0b`](https://github.com/vshanbha/weshall-portfolio/commit/7c33b0b), [`b078f18`](https://github.com/vshanbha/weshall-portfolio/commit/b078f18), [`8bc8beb`](https://github.com/vshanbha/weshall-portfolio/commit/8bc8beb), [`c246675`](https://github.com/vshanbha/weshall-portfolio/commit/c246675), [`afcba3b`](https://github.com/vshanbha/weshall-portfolio/commit/afcba3b))
- Contact CTA e2e assertions bound to `siteConfig.bookingUrl` instead of a pinned href ([`194e1db`](https://github.com/vshanbha/weshall-portfolio/commit/194e1db), [`26c021d`](https://github.com/vshanbha/weshall-portfolio/commit/26c021d), [`6161c35`](https://github.com/vshanbha/weshall-portfolio/commit/6161c35))
- Dependency hygiene: the Astro bump and a pin on the Linux compiler binding ([`cd35bd3`](https://github.com/vshanbha/weshall-portfolio/commit/cd35bd3), [`8d74391`](https://github.com/vshanbha/weshall-portfolio/commit/8d74391))

### Content

- Title case for published article headings: 32 headings across 7 articles, with the pass shipped in `scripts/titlecase.mjs` and the rule documented in `AGENTS.md` ([`0ddee22`](https://github.com/vshanbha/weshall-portfolio/commit/0ddee22), [`80f717d`](https://github.com/vshanbha/weshall-portfolio/commit/80f717d))
- The Wispr Flow alternatives shortlist and the Hex test drive published, with four sourced data graphics, hero images and the GLM model-choice section ([`ad83cbe`](https://github.com/vshanbha/weshall-portfolio/commit/ad83cbe), [`f0aa3ec`](https://github.com/vshanbha/weshall-portfolio/commit/f0aa3ec), [`edc5851`](https://github.com/vshanbha/weshall-portfolio/commit/edc5851), [`689ea0b`](https://github.com/vshanbha/weshall-portfolio/commit/689ea0b), [`5da8472`](https://github.com/vshanbha/weshall-portfolio/commit/5da8472), [`7f24797`](https://github.com/vshanbha/weshall-portfolio/commit/7f24797))
- The brand-identity article and the public branding skill exported into the repository ([`1b48f7e`](https://github.com/vshanbha/weshall-portfolio/commit/1b48f7e), [`ebbbe36`](https://github.com/vshanbha/weshall-portfolio/commit/ebbbe36))
- Article copy aligned, frontmatter exported, same-site links cleaned and the starting model named ([`d07f119`](https://github.com/vshanbha/weshall-portfolio/commit/d07f119), [`4f052ab`](https://github.com/vshanbha/weshall-portfolio/commit/4f052ab), [`aede69f`](https://github.com/vshanbha/weshall-portfolio/commit/aede69f), [`d9147d7`](https://github.com/vshanbha/weshall-portfolio/commit/d9147d7), [`8fd78e2`](https://github.com/vshanbha/weshall-portfolio/commit/8fd78e2))

### Tests

- WCAG 2.2 AA scans extended to `/en/skills`, `/de/skills` and the agentic-sprint article ([`60ab37b`](https://github.com/vshanbha/weshall-portfolio/commit/60ab37b), [`e4f4ee0`](https://github.com/vshanbha/weshall-portfolio/commit/e4f4ee0))

### Docs

- The Pre-Commit Best-Practice Pass added to `STANDARDS.md` with a pointer in the Definition of Done ([`2c39585`](https://github.com/vshanbha/weshall-portfolio/commit/2c39585), [`17db173`](https://github.com/vshanbha/weshall-portfolio/commit/17db173))
- Gate B review guidance synced with the pinned reviewer model ([`042d19e`](https://github.com/vshanbha/weshall-portfolio/commit/042d19e), [`99b6b8c`](https://github.com/vshanbha/weshall-portfolio/commit/99b6b8c))
- Release-pass nits: the `getNavRoutes` JSDoc orders corrected and the hidden skills label annotated ([`6fa3566`](https://github.com/vshanbha/weshall-portfolio/commit/6fa3566))

### Chores

- Core-dump ignore patterns anchored to the repository root ([`f61ad1d`](https://github.com/vshanbha/weshall-portfolio/commit/f61ad1d), [`c3f505b`](https://github.com/vshanbha/weshall-portfolio/commit/c3f505b))

### Commits

`7a5009f` - fix: close the staging review nits
`f0ac64f` - feat: stage the ai-attribution-log skill behind a draft flag
`0d2f708` - chore: close the last two review nits
`8ed74b2` - fix: close the remaining review nits on the release
`15575c1` - fix: close round-2 Gate B findings on the author-card mechanism
`2b922a7` - fix: close the Gate B findings on the author-card mechanism
`49a91dc` - feat: resolve article author cards from the authors collection
`dc6acd4` - fix: derive the AuthorCard About link from getLocalizedPath
`d927619` - chore: bump version to 0.6.2
`6fa3566` - docs: align getNavRoutes JSDoc with the real orders and annotate the hidden skills label
`17db173` - docs: close Gate B findings on the best-practice pass
`2c39585` - docs: add the Pre-Commit Best-Practice Pass to STANDARDS.md
`9c8346f` - nav: drop skills from the menus, keep it agent-discoverable (user ruling 2026-12-17)
`4cd8685` - Author card at the bottom of every article: photo, one-line bio, About link (user ruling 2026-12-17)
`e989f31` - Gate B round 18: name the loader's real parser (yaml timestamp tag), anchor the BOM strip to byte 0, stop over-stating loader parity
`f8d1d49` - Gate B round 17: null-safe yaml parse, loader-true BOM strip, blog long-form claim downgraded to what the code does
`7f2b915` - Gate B round 16: parse frontmatter with yaml (kills the caveat list), per-locale name uniqueness, formatDate long-form backstop, Dates rule as nested list
`919ce11` - Gate B round 15: unique-name guard, T-form timestamp parse, exactness rationale in date backstop, German long form in STANDARDS
`17249b1` - Gate B round 14: explicit day/month/year formatter (de-DE really renders 17. Dez. 2026), UTC-pinned typed formatDate, intlDateTags backstop test, name-paired date assertions
`a9c15e1` - Gate B round 13: shared intlDateTags map, <time datetime> in cards, British-date rule in STANDARDS, site-wide en-GB formatDate, datetime-checked test
`a563dbd` - Gate B round 12: bidirectional language contract assertions, en-GB/de-DE dates, JSON-LD read via DOM (Playwright text engine skips scripts)
`115884e` - Gate B round 11: per-entry date format, pin card lang and JSON-LD inLanguage assertions
`58453dd` - Gate B round 10: anchored frontmatter match with documented limitation, collapsed comments, mark skill card language for WCAG 3.1.2
`20480dc` - Gate B round 9: correct locale-default semantics for every locale, single parse pass, German lang assertion, self-documenting C1 test
`b9ddc25` - Gate B round 8: frontmatter-scoped locale count for en and de, pin C1 and tab-stripping decisions in the schema tests
`b4394b5` - Gate B round 7: correct sanitiser docs, extract testable relatedArticle schema with unit coverage, locale-aware JSON-LD count, policy line in STANDARDS.md
`b92571f` - Gate B round 6: shared escapeInlineJson helper with policy note, fs-derived JSON-LD count, control-character rejection, sharper relatedArticle message
`75720d0` - Gate B round 5: close protocol-relative edge, correct guard comment, exact JSON-LD count, normalised licence match, escape all inline JSON scripts
`f05244e` - Gate B round 4: fix P0 guard path (cwd-anchored, proven by build), two-stage relatedArticle check, JSON-LD hardening, velocity metadata, tool and doc nits
`2f9d67d` - Gate B round 3: skills JSON-LD, anchored build guards, URL-parser relatedArticle check, skills page test, hardened title-case mirror, drop dead nav.config
`80f717d` - Title case round 2: cover .mdx articles, fix compound words, ship the pass in scripts/ and document the rule in AGENTS.md
`0ddee22` - Title case for published article headings: 32 headings across 7 articles (factory tools/titlecase pass)
`7554da6` - Gate B follow-ups: internal-path check for relatedArticle, build-time SKILL.md existence check, flat skills glob, dead-config wording
`372a217` - Fix Gate B nits: wire skills into routes.ts (nav, bare redirect, hreflang, switcher), derive raw SKILL.md URL, render skill bodies, aria labels and empty state
`60ab37b` - Test: scan /en/skills and /de/skills for WCAG 2.2 AA
`b9151db` - Add AI Agent skills page: skills collection, listing, nav entry, i18n and OG cards
`fa394bb` - License: MIT carve-out for published skills, publish ai-attribution-log SKILL.md
`4f052ab` - content: name starting model and clean same-site links
`d8c8c32` - fix: harden header rowspan sweep and body colspan labels
`d07f119` - content: align article copy and export frontmatter
`daf9d45` - refactor: handle multi-row and colspan table headers
`49ead2b` - fix(a11y): use lighter brand token on inverted footers, lock contrast
`2efd7aa` - fix(a11y): darken light-theme brand wordmark for WCAG contrast
`caab4d2` - refactor: extract table plugin and cover mobile scorecards with axe
`aede69f` - content: anchor the slow-model bullet to the initial setup
`d9147d7` - content: drop stale default label from Hex test drive
`021dc6a` - fix(a11y): pin table roles on mobile cards
`608eefd` - feat(content): render wide article tables as labelled cards on mobile
`8fd78e2` - content: close copy nits in the two exported articles
`7f24797` - Set hero graphics and feature the Tech-Selection Report
`5da8472` - Add four sourced data graphics to the two exported articles
`689ea0b` - Explain the GLM model choice in the exported Hex test drive
`edc5851` - Mark Hex hotkey as a tested check in the exported article
`f0aa3ec` - Add Hex test drive article; add SEO title for Wispr shortlist
`ad83cbe` - Add Wispr Flow alternatives shortlist to articles and llms.txt
`6161c35` - fix(tests): rename the config guard to .test.ts, tighten the CTA count assertion and guard locale booking URLs
`26c021d` - fix(contact): default-import siteConfig in the e2e spec, harden the CTA locator and add a config guard test
`194e1db` - fix(contact): bind the CTA e2e assertion to siteConfig.bookingUrl instead of a pinned Calendly href
`4950575` - booking: move the Let's talk CTA from Calendly to cal.com conversation link
`8d74391` - fix(deps): pin @astrojs/compiler-binding-linux-x64-gnu to 0.4.1
`e4f4ee0` - test(a11y): scan agents-for-non-coding-work article in WCAG suite
`eaf6ddc` - fix(home): restore the mark guard and cover both a11y regressions
`7e36399` - fix(home): guard client-mark links and name them for screen readers
`c95136f` - fix(home): link client logos to their company websites
`671916a` - feat(home): PowerMarket testimonial gains Abhinav's approved photo and logomark
`c3f505b` - fix: anchor crash-dump ignore patterns to the repo root
`f61ad1d` - chore: ignore core dumps in repo root
`042d19e` - docs: sync Gate B review guidance with pinned reviewer model
`99b6b8c` - chore: use qwen3.8-flash as the Gate B review agent
`c246675` - test: restore the .nvmrc guard and cover every counter importer (refs #52)
`8bc8beb` - fix: keep export-shaped prose and reject mixed fences (refs #52)
`b078f18` - fix: harden word counting and require wordCount (refs #52)
`afcba3b` - test: check Node ranges with real semver (refs #52)
`7c33b0b` - fix: remove reading-time fallbacks and close guard gaps
`e87ff71` - fix: close word-count guard gaps from Gate B review
`23b7d03` - fix: restore Node floor and harden word counting with guards
`8dc20ff` - fix: share word counting across cards and article pages
`ebbbe36` - content: clear review findings on the brand-identity export
`1b48f7e` - content: export brand-identity article and public branding skill
`cd35bd3` - chore(deps): bump astro

## [v0.6.1] - 2026-11-29

A branding-led release. The 2026-11-29 rulings land in `package.json`, the README and `llms.txt`, which is rewritten in the founder's own first-person voice with a Client work section of four selected engagements and seven curated articles. Testimonials gain their client-approved avatars and logomarks, the private vault's name is scrubbed from current files, the OG card and its fixtures are fixed, and the preview-server lifecycle is documented end to end.

### Features

- Testimonials gain the client-approved identity assets: BlueMoney's avatar and logomark, then Kunal and Tushar's approvals bringing avatars to Ourish and BauAI, then the Ourish logomark extracted from the client's own site ([`2eb9d3c`](https://github.com/vshanbha/weshall-portfolio/commit/2eb9d3c), [`3877115`](https://github.com/vshanbha/weshall-portfolio/commit/3877115), [`3937e57`](https://github.com/vshanbha/weshall-portfolio/commit/3937e57))

### Bug Fixes

- Testimonials: the corrupt `tushar-adsul.jpg` is replaced with the clean download; approved assets render in every locale with alt text read from the bundles; avatars grow to 64px and marks to 40px with BauAI's real SVG wordmark (plus a white variant for dark backgrounds) and BlueMoney rendered as their text logo; the portrait Ourish mark is sized per item at `h-16` ([`4f31fe5`](https://github.com/vshanbha/weshall-portfolio/commit/4f31fe5), [`22c3eae`](https://github.com/vshanbha/weshall-portfolio/commit/22c3eae), [`c66ef85`](https://github.com/vshanbha/weshall-portfolio/commit/c66ef85), [`34868e5`](https://github.com/vshanbha/weshall-portfolio/commit/34868e5))
- OG cards: the blog title uses "and" because the card renderer escapes the ampersand ([`5ba8110`](https://github.com/vshanbha/weshall-portfolio/commit/5ba8110))
- Reviewer backlog: Astro 7 sweep, `llms.txt` first-person voice and OG word-boundary truncation ([`849b448`](https://github.com/vshanbha/weshall-portfolio/commit/849b448))

### Tests

- OG card tests: the fixture quotes the current blog description instead of the retired copy, and the mid-word example is refreshed with a guard on fixture length ([`eb52f5f`](https://github.com/vshanbha/weshall-portfolio/commit/eb52f5f), [`6cbcf99`](https://github.com/vshanbha/weshall-portfolio/commit/6cbcf99))

### Content

- `llms.txt` rewritten: a first-person founder-led intro from line one (two-time founder and hands-on senior software architect, bridge, outcome sentence, free fifteen-minute call), a Client work section with four selected engagements (BlueMoney, Sable International, BauAI, PowerMarket) keeping the build-vs-buy framing free of client commercial figures, and a curated Selected articles list of seven while the full archive stays on the blog page, sitemap and RSS ([`74cf1fc`](https://github.com/vshanbha/weshall-portfolio/commit/74cf1fc))
- `llms.txt` voice pass: em dashes dropped in favour of commas, colons and periods; the Home and Contact page descriptions de-internalised; the Home line mapped to the real page with a grammar nit fixed ([`123ff8b`](https://github.com/vshanbha/weshall-portfolio/commit/123ff8b), [`84efdbc`](https://github.com/vshanbha/weshall-portfolio/commit/84efdbc), [`bce9248`](https://github.com/vshanbha/weshall-portfolio/commit/bce9248))
- Blog and article copy: the blog title and description simplified to the author's wording, the remaining deep-dive phrasing retired from the README and the `llms.txt` intro (the German heading uses "und"), the articles collection description follows the simplified positioning, and the blog meta description uses the author's own phrasing ([`5000d96`](https://github.com/vshanbha/weshall-portfolio/commit/5000d96), [`f8b8412`](https://github.com/vshanbha/weshall-portfolio/commit/f8b8412), [`76655a6`](https://github.com/vshanbha/weshall-portfolio/commit/76655a6), [`69f5a9e`](https://github.com/vshanbha/weshall-portfolio/commit/69f5a9e))
- Services and Philosophy meta descriptions lose their em dashes in both locales, comma and colon replacing the dash ([`15b1093`](https://github.com/vshanbha/weshall-portfolio/commit/15b1093))
- The private vault's name is scrubbed from the how-this-site-was-built article, with the vault source synced ([`d12dce3`](https://github.com/vshanbha/weshall-portfolio/commit/d12dce3))

### Docs

- The ruled identity lands in `package.json` and the README: "two-time founder and hands-on senior software architect" replaces the retired "freelance software developer and fractional CTO" wording ([`b50e708`](https://github.com/vshanbha/weshall-portfolio/commit/b50e708))
- Site description and About phrasing follow the same positioning across the README header and About section, the `package.json` description and the `llms.txt` identity line, including the author's "twenty years of building and deploying software in production" wording ([`0e1c154`](https://github.com/vshanbha/weshall-portfolio/commit/0e1c154), [`a585bb6`](https://github.com/vshanbha/weshall-portfolio/commit/a585bb6), [`d5f670e`](https://github.com/vshanbha/weshall-portfolio/commit/d5f670e))
- Private vault: the name is scrubbed from current files, residual history exposure is documented and dead CHANGELOG hash citations are fixed; the Residual Exposure section is dropped from SECURITY.md per the owner decision; CHANGELOG quote integrity is guarded for pre-December-2026 entries ([`773347b`](https://github.com/vshanbha/weshall-portfolio/commit/773347b), [`ec5c3df`](https://github.com/vshanbha/weshall-portfolio/commit/ec5c3df), [`e70fb14`](https://github.com/vshanbha/weshall-portfolio/commit/e70fb14))
- Preview server lifecycle documented: status, logs and stop subcommands in the README commands table (with the workspace-root and `--background` traps), and the same rows synced into AGENTS.md's Development Commands table ([`a28be4d`](https://github.com/vshanbha/weshall-portfolio/commit/a28be4d), [`95a19eb`](https://github.com/vshanbha/weshall-portfolio/commit/95a19eb))
- Stray-preview notes corrected and completed across DEPLOYMENT and the README: stop commands added to both local-preview steps, the symptom rewritten to the real hazard (a stale server silently reused by Playwright rather than EADDRINUSE), the runs that hit it named, the agent-session auto-background trap explained (Ctrl+C being a no-op once Astro has detached), and the review nits closed ([`d5ce8c5`](https://github.com/vshanbha/weshall-portfolio/commit/d5ce8c5), [`af7fa9a`](https://github.com/vshanbha/weshall-portfolio/commit/af7fa9a), [`94969e3`](https://github.com/vshanbha/weshall-portfolio/commit/94969e3), [`e03e635`](https://github.com/vshanbha/weshall-portfolio/commit/e03e635), [`1ddeaa3`](https://github.com/vshanbha/weshall-portfolio/commit/1ddeaa3), [`d44f3af`](https://github.com/vshanbha/weshall-portfolio/commit/d44f3af))

### Commits

`74cf1fc` - docs(llms): rewrite — founder-led intro, client work, curated articles
`b50e708` - chore(meta): package.json and README match the ruled identity
`d44f3af` - docs: fix the last two review nits on the preview notes
`1ddeaa3` - docs: close the auto-background loop across README, AGENTS and DEPLOYMENT
`15b1093` - copy(i18n): em-dash sweep in Services and Philosophy meta descriptions
`e03e635` - docs(readme): explain the agent-session auto-background trap
`94969e3` - docs(deployment): sharpen the stray-preview note per review nits
`af7fa9a` - docs(deployment): correct the stray-preview symptom — silent reuse, not EADDRINUSE
`d5ce8c5` - docs(deployment): note how to stop a preview server holding port 4321
`95a19eb` - docs(agents): sync the Development Commands table with the preview lifecycle
`a28be4d` - docs(readme): document the preview server lifecycle — status, logs, stop
`bce9248` - docs(llms): Home line maps to the real page (H1, stories, testimonials); grammar nit
`84efdbc` - docs(llms): voice pass — de-internalise the Home and Contact page descriptions
`123ff8b` - docs(llms): drop em dashes per ai-tells — commas, colons and periods instead
`5ba8110` - fix(blog): OG title uses 'and' — the card renderer escapes the ampersand
`6cbcf99` - test(og): refresh the mid-word example and guard the fixture length
`eb52f5f` - test(og): fixture quotes the current blog description, not the retired copy
`76655a6` - docs: articles collection description follows the simplified positioning
`f8b8412` - copy: retire the remaining deep-dive phrasing in README and the llms.txt intro; German heading uses 'und'
`5000d96` - copy(blog): simplify the blog title and description (author's wording)
`e70fb14` - docs(agents): guard CHANGELOG quote integrity for pre-December-2026 entries
`ec5c3df` - docs: drop the Residual Exposure section from SECURITY.md (owner decision)
`d12dce3` - content: scrub the vault's name from the how-this-site-was-built article (vault source synced)
`773347b` - docs: scrub the private vault's name from current files; document residual history exposure; fix dead CHANGELOG hash citations
`849b448` - fix: reviewer backlog — Astro 7 sweep, llms.txt first-person voice, OG word-boundary truncation
`69f5a9e` - docs(seo): blog meta description uses the author's own phrasing — last 'production architecture' occurrence
`d5f670e` - docs: README About uses the author's own phrasing — twenty years of building and deploying software in production
`a585bb6` - docs: fix README production-architecture phrase; package.json description per positioning
`0e1c154` - docs: site description per positioning — README About/header, llms.txt identity line
`34868e5` - fix(testimonials): size the Ourish mark per-item — portrait logo at h-16
`c66ef85` - fix(testimonials): larger marks; BauAI's real SVG wordmark; BlueMoney rendered as their text logo
`22c3eae` - fix(i18n): approved assets render in every locale; alt text from the bundles
`4f31fe5` - fix(assets): replace the corrupt tushar-adsul.jpg with the clean download
`3937e57` - feat(home): Ourish logomark — sourced from the client's own site
`3877115` - feat(home): Kunal and Tushar approvals — avatars for Ourish and BauAI
`2eb9d3c` - feat(home): BlueMoney testimonial gains the client-approved avatar and logomark

## [v0.6.0] - 2026-11-25

Two SEO audit cycles, both run against the rebuilt `seo` skill. A
live-site audit fixed every actionable finding; a second pass on the
local build closed the rest and made internal links resolve to the
canonical trailing-slash URLs. The article corpus gains two new
articles, one `<h1>` per page, titles within search display limits
(the visible title stays full; a new `seoTitle` field carries the
short `<title>` tag), and AI-readable meta throughout.

### Features

- New optional `seoTitle` frontmatter field: a short title used only for the `<title>`/`og:title`/`twitter:title` tag, so long-titled articles keep their full visible title (hero, h1, RSS, cards) while the SERP tag stays within ~60 characters; guarded by a new build test measuring the decoded title ([`1acf5ef`](https://github.com/vshanbha/weshall-portfolio/commit/1acf5ef)), with the review nit tightening the bound to 43 so schema and guard agree ([`89c1ecd`](https://github.com/vshanbha/weshall-portfolio/commit/89c1ecd))

### Bug Fixes

- Articles: remove the duplicate body `<h1>` (the hero already renders one) and bring six titles/four meta descriptions within search display limits ([`6878fc0`](https://github.com/vshanbha/weshall-portfolio/commit/6878fc0))
- Canonical JSON-LD: Person, breadcrumb, reviewer and publishing-principles URLs locale-prefixed and trailing-slashed; `Person.sameAs` gains GitHub and Stack Overflow ([`2f0dbae`](https://github.com/vshanbha/weshall-portfolio/commit/2f0dbae))
- og:image: SVG heroes fall back to the generated PNG (social crawlers do not render SVG); width/height emitted for generated cards; og:image:alt describes the card, not the hero artwork; a duplicated alt meta line removed ([`34725eb`](https://github.com/vshanbha/weshall-portfolio/commit/34725eb), [`8707295`](https://github.com/vshanbha/weshall-portfolio/commit/8707295), [`590b2c6`](https://github.com/vshanbha/weshall-portfolio/commit/590b2c6))
- Internal links resolve to the trailing-slash canonical form sitewide — nav, footer, language switcher, hero buttons, story cards, redirect targets; Header active-state made slash-insensitive; a 15-case contract suite pins the helper forms ([`8d9cb60`](https://github.com/vshanbha/weshall-portfolio/commit/8d9cb60), [`c8d1c72`](https://github.com/vshanbha/weshall-portfolio/commit/c8d1c72), [`584ac0e`](https://github.com/vshanbha/weshall-portfolio/commit/584ac0e), [`54f499c`](https://github.com/vshanbha/weshall-portfolio/commit/54f499c))
- Sitemap: the noindex legal pages are excluded, with a build guard ([`d0add19`](https://github.com/vshanbha/weshall-portfolio/commit/d0add19))
- 404: the og:image card is generated and reads the translation bundles ([`817fcab`](https://github.com/vshanbha/weshall-portfolio/commit/817fcab), [`2c974e5`](https://github.com/vshanbha/weshall-portfolio/commit/2c974e5))
- Build: `SITE_URL` resolved from one env source for config and canonical URLs — local builds no longer mix localhost into robots/sitemap/RSS while canonicals use production ([`fe8ecbf`](https://github.com/vshanbha/weshall-portfolio/commit/fe8ecbf))
- OG cards read the translation bundles instead of hardcoded English; the locale-less cards follow `defaultLocale` ([`1150312`](https://github.com/vshanbha/weshall-portfolio/commit/1150312), [`2b72757`](https://github.com/vshanbha/weshall-portfolio/commit/2b72757))

### Content

- Export two articles: ChatGPT Recommends Not Buying ChatGPT (with an AI-disclosed, C2PA-verified hero) and Every Few Years a Programming Language Gets a Eulogy ([`b029cd5`](https://github.com/vshanbha/weshall-portfolio/commit/b029cd5), [`4a05ec2`](https://github.com/vshanbha/weshall-portfolio/commit/4a05ec2), [`9ddd111`](https://github.com/vshanbha/weshall-portfolio/commit/9ddd111), [`9e27de7`](https://github.com/vshanbha/weshall-portfolio/commit/9e27de7))
- Restore the full titles on four articles (the short forms moved into `seoTitle`); the Solr article joins Related Posts via two shared tags ([`115eee1`](https://github.com/vshanbha/weshall-portfolio/commit/115eee1), [`748e947`](https://github.com/vshanbha/weshall-portfolio/commit/748e947))
- Give the services page its own description, replace the blog-index placeholder and expand the philosophy description, in both locales ([`4213215`](https://github.com/vshanbha/weshall-portfolio/commit/4213215), [`6d8386e`](https://github.com/vshanbha/weshall-portfolio/commit/6d8386e))
- Refresh `llms.txt`: all twelve articles at their on-site URLs, Philosophy and the German locale in Key pages, stale claims corrected ([`3d40c52`](https://github.com/vshanbha/weshall-portfolio/commit/3d40c52))
- Testimonials: tabs lead with the strongest quote (BauAI), each gains an engagement context tag linking to the matching story card; quotes stay verbatim ([`9eaf1fc`](https://github.com/vshanbha/weshall-portfolio/commit/9eaf1fc))

### Docs

- Rebuild the `seo` skill against the codebase — corrected collections, schema-generator and sitemap facts; a new AI Search (answer engines) section; a known-tracked-issues table; an extended checklist — with review nits ([`dc337b6`](https://github.com/vshanbha/weshall-portfolio/commit/dc337b6), [`7daf37f`](https://github.com/vshanbha/weshall-portfolio/commit/7daf37f), [`e4b1a0e`](https://github.com/vshanbha/weshall-portfolio/commit/e4b1a0e))

### Commits

`9eaf1fc` - fix(home): testimonials lead with the strongest quote and gain engagement tags
`1b0a9b2` - chore: bump version to 0.6.0
`54f499c` - fix(seo): bare-path redirect targets slash-terminated; link-shape contract tests
`584ac0e` - fix(seo): close the remaining hand-rolled slash-less links (review nits)
`c8d1c72` - fix(seo): all internal links resolve to the trailing-slash canonical form
`748e947` - fix(articles): Solr/ZooKeeper article joins Related Posts via two honest tags
`2b72757` - docs: refresh stale comment on the localized OG card map
`1150312` - fix(seo): OG cards read the translation bundles; default-locale derived
`2c974e5` - fix(seo): 404 OG card reads bundle strings; correct .env.example override story
`590b2c6` - fix(seo): remove duplicated og:image:alt meta line
`fe8ecbf` - fix(build): resolve SITE_URL for astro.config from the same env source as canonicals
`817fcab` - fix(seo): generate the /og/404.png card
`8707295` - fix(seo): og:image dimensions and accurate alt for generated article cards
`89c1ecd` - fix(seo): review nits — exact seoTitle bound, twitter:title documented
`115eee1` - fix(articles): restore full titles on four articles; short titles move to seoTitle
`1acf5ef` - feat(seo): seoTitle field — short <title>, full visible title
`e4b1a0e` - fix(seo): close Gate B review nits on the audit-fix branch
`3d40c52` - fix(seo): refresh llms.txt against the live site; prettier reflow of skill
`6d8386e` - fix(seo): expand philosophy description to meta length
`4213215` - fix(seo): unique services description; real blog-index description
`2f0dbae` - fix(seo): canonical, trailing-slashed URLs in JSON-LD; extend Person sameAs
`d0add19` - fix(seo): exclude noindex legal pages from the sitemap
`34725eb` - fix(seo): SVG heroes fall back to the dynamic PNG as og:image
`8d9cb60` - fix(seo): related-post links resolve to canonical locale URLs
`6878fc0` - fix(articles): remove duplicate body H1, bring titles/descriptions within limits
`7daf37f` - docs: seo skill review nits — OG input signature, locale-prefixed routes
`dc337b6` - docs: update seo skill — fix drift against codebase, add answer-engine guidance
`9e27de7` - fix: balance parens around OpenCode for Teams link in ChatGPT article
`9ddd111` - feat: add Every Few Years a Programming Language Gets a Eulogy article
`4a05ec2` - content: add AI-disclosed hero image (Microsoft Designer, C2PA-verified provenance) to ChatGPT article
`b029cd5` - content: export ChatGPT Recommends Not Buying ChatGPT to the blog

## [v0.5.0] - 2026-11-08

Minor: the i18n layer is rebuilt on a single locale switch — locale types
narrowed to the enabled set, redirects/sitemap/content-schema derived from
it, base-path-aware URL helpers, and a language-activation playbook that
closes #20. The redirect shims and the 404 page now render from the
translation bundles under a new String Integrity rule with a machine guard,
GitHub Actions move off Node 20 (closing #51), the build-test suite gains
RSS, freshness and shim guards, the sprint post-mortem ships, and the
project standards move out of AGENTS.md into `docs/STANDARDS.md`.

### Bug Fixes

- Narrow locale types to the enabled locales and type-check every translation file, the core #20 fix ([`d41cfc7`](https://github.com/vshanbha/weshall-portfolio/commit/d41cfc7))
- Derive the content-schema locale enum and default from the enabled locales ([`f001b50`](https://github.com/vshanbha/weshall-portfolio/commit/f001b50), [`8a67244`](https://github.com/vshanbha/weshall-portfolio/commit/8a67244))
- Make the base dimension real: shared URL helper, base-aware redirect/sitemap/OG guards, derived shims, with the review fixes ([`aebf426`](https://github.com/vshanbha/weshall-portfolio/commit/aebf426), [`f948443`](https://github.com/vshanbha/weshall-portfolio/commit/f948443), [`cb85cd9`](https://github.com/vshanbha/weshall-portfolio/commit/cb85cd9))
- Link and tag RSS items by `defaultLocale` instead of stripping the en/ prefix ([`592ff06`](https://github.com/vshanbha/weshall-portfolio/commit/592ff06))
- Render the redirect shims and the 404 page from the default-locale bundle, with a base-aware 404 locale ([`ec52e4c`](https://github.com/vshanbha/weshall-portfolio/commit/ec52e4c), [`4971889`](https://github.com/vshanbha/weshall-portfolio/commit/4971889))

### Content

- Export the one-week agentic development sprint post-mortem with hero image and AI-provenance disclosure ([`fdf5ece`](https://github.com/vshanbha/weshall-portfolio/commit/fdf5ece), [`0d5483a`](https://github.com/vshanbha/weshall-portfolio/commit/0d5483a), [`de79249`](https://github.com/vshanbha/weshall-portfolio/commit/de79249), [`d5752a8`](https://github.com/vshanbha/weshall-portfolio/commit/d5752a8), [`9ab36f5`](https://github.com/vshanbha/weshall-portfolio/commit/9ab36f5))

### Tests

- Add the RSS feed guard and a shared dist-freshness gate across every build suite, with review nits ([`12540e4`](https://github.com/vshanbha/weshall-portfolio/commit/12540e4), [`9084d40`](https://github.com/vshanbha/weshall-portfolio/commit/9084d40), [`e4756e6`](https://github.com/vshanbha/weshall-portfolio/commit/e4756e6))
- Harden the article-hero freshness check and skip its nested build when dist is fresh ([`e12cead`](https://github.com/vshanbha/weshall-portfolio/commit/e12cead), [`51a19ae`](https://github.com/vshanbha/weshall-portfolio/commit/51a19ae), [`2a44729`](https://github.com/vshanbha/weshall-portfolio/commit/2a44729))
- Guard the shim and 404 strings against re-hardcoding, count-checking every built blog shim ([`6584cba`](https://github.com/vshanbha/weshall-portfolio/commit/6584cba))
- Cover the /philosophy bare redirect in e2e ([`fd7b854`](https://github.com/vshanbha/weshall-portfolio/commit/fd7b854))

### CI/CD

- Run the full test suite inside `pnpm validate` so guards run automatically ([`e1152d3`](https://github.com/vshanbha/weshall-portfolio/commit/e1152d3))
- Bump GitHub Actions off Node 20, closing #51 ([`b093371`](https://github.com/vshanbha/weshall-portfolio/commit/b093371))

### Docs

- Add the language-activation playbook, closing #20, with its review fixes ([`7d0a9a5`](https://github.com/vshanbha/weshall-portfolio/commit/7d0a9a5), [`85d6f09`](https://github.com/vshanbha/weshall-portfolio/commit/85d6f09), [`e608c58`](https://github.com/vshanbha/weshall-portfolio/commit/e608c58), [`99365a0`](https://github.com/vshanbha/weshall-portfolio/commit/99365a0))
- Add the String Integrity rule and pre-Gate-B audit step, the AGENTS.md i18n exception, and the Regression Guard Rule ([`dbb8498`](https://github.com/vshanbha/weshall-portfolio/commit/dbb8498), [`c53da8b`](https://github.com/vshanbha/weshall-portfolio/commit/c53da8b), [`05edf08`](https://github.com/vshanbha/weshall-portfolio/commit/05edf08), [`5ccb44c`](https://github.com/vshanbha/weshall-portfolio/commit/5ccb44c))
- Move the project standards into `docs/STANDARDS.md` and point the skills at the canonical Iron Laws ([`b8463d6`](https://github.com/vshanbha/weshall-portfolio/commit/b8463d6), [`a78c571`](https://github.com/vshanbha/weshall-portfolio/commit/a78c571), [`37dc532`](https://github.com/vshanbha/weshall-portfolio/commit/37dc532), [`1da70b3`](https://github.com/vshanbha/weshall-portfolio/commit/1da70b3))
- Replace the template's es/fr JSDoc examples with real en/de URLs ([`f946117`](https://github.com/vshanbha/weshall-portfolio/commit/f946117))
- Describe the full validate chain and fix the stale enumerations ([`825a438`](https://github.com/vshanbha/weshall-portfolio/commit/825a438), [`c38b34d`](https://github.com/vshanbha/weshall-portfolio/commit/c38b34d), [`b80a4e7`](https://github.com/vshanbha/weshall-portfolio/commit/b80a4e7))
- Drop the redundant test checklist items from both release-pr templates ([`6c888fb`](https://github.com/vshanbha/weshall-portfolio/commit/6c888fb), [`b3110d6`](https://github.com/vshanbha/weshall-portfolio/commit/b3110d6))
- Remove the duplicated Shell Command Integrity bullet ([`558e80a`](https://github.com/vshanbha/weshall-portfolio/commit/558e80a))

### Chores

- Refactor: derive the remaining locale state, redirects, sitemap filter and build tests from the single switch ([`2db74f1`](https://github.com/vshanbha/weshall-portfolio/commit/2db74f1), [`8ce7111`](https://github.com/vshanbha/weshall-portfolio/commit/8ce7111))
- Delete the three shadowed redirect shims ([`756c10c`](https://github.com/vshanbha/weshall-portfolio/commit/756c10c))
- Final review nits: freshness comment, lockfile input, release-pr wording ([`2f201ab`](https://github.com/vshanbha/weshall-portfolio/commit/2f201ab))
- Bump satori ([`d0b7fc7`](https://github.com/vshanbha/weshall-portfolio/commit/d0b7fc7))

### Commits

`79eabf6` - chore: bump version to 0.5.0
`1da70b3` - docs(standards): final nits from the 37dc532 review
`37dc532` - docs(standards): widen the canonical Iron Laws rows to cover valid usage
`a78c571` - docs: point the skills at the canonical Iron Laws; scope the private-vault reference
`b8463d6` - docs: move project standards out of AGENTS.md into docs/STANDARDS.md
`f946117` - docs(i18n): replace the template's es/fr JSDoc examples with real en/de URLs (refs #52)
`5ccb44c` - docs(agents): String Integrity wording nits + stale locale list (refs #52)
`05edf08` - docs(agents): add the String Integrity rule and the audit step (refs #52)
`6584cba` - test(shim-strings): count-check the blog shims; honest 404 chrome comment (refs #52)
`4971889` - fix(i18n): resolve the ec52e4c review findings — dynamic shim test, base-aware 404 locale (refs #52)
`ec52e4c` - fix(i18n): render redirect shims and the 404 page from the default-locale bundle (refs #52)
`b3110d6` - docs(release-pr): drop the redundant 'pnpm test' checklist box from both templates (refs #20)
`6c888fb` - docs(release-pr): drop the redundant 'Tests pass' checklist item (refs #20)
`e4756e6` - test(provenance): include the collection-time about page in the freshness markers (refs #20)
`9084d40` - test(build): review nits on the freshness gate and RSS guard (refs #20)
`12540e4` - test(build): RSS feed guard + shared dist-freshness gate for all build suites (refs #20)
`558e80a` - docs: remove the duplicated Shell Command Integrity bullet (refs #20)
`99365a0` - docs(i18n): align the backstop wording in doc and test header (refs #20)
`e608c58` - docs(i18n): final playbook nits from the review (refs #20)
`85d6f09` - docs(i18n): resolve REQUEST-CHANGES on the activation playbook (refs #20)
`7d0a9a5` - docs(i18n): add the language-activation playbook (closes #20)
`b093371` - ci: bump GitHub Actions off Node 20 (fixes #51)
`fd7b854` - test(e2e): cover the /philosophy bare redirect (refs #20)
`756c10c` - chore(i18n): delete the three shadowed redirect shims (refs #20)
`2f201ab` - chore: final review nits — freshness comment, lockfile input, release-pr wording (refs #20)
`51a19ae` - test(article-hero): add package.json to freshness inputs, tidy statSync (refs #20)
`b80a4e7` - docs: standardise validate wording as 'vitest suite' (refs #20)
`592ff06` - fix(rss): drop the dead en/ slug strip, link and tag by defaultLocale (refs #20)
`cb85cd9` - fix(i18n): resolve REQUEST-CHANGES on f948443 — shim titles, blog-detail fallback, base consistency (refs #20)
`f948443` - fix(i18n): resolve REQUEST-CHANGES on aebf426 — live shims, meta-refresh, sitemap target (refs #20)
`aebf426` - fix(i18n): make the base dimension real — shared helper, base-aware guards, derived shims (refs #20)
`8ce7111` - refactor(i18n): derive redirects, sitemap filter and build tests from the switch (refs #20)
`e12cead` - test(article-hero): harden the freshness check per review nits (refs #20)
`2db74f1` - refactor(i18n): derive remaining locale state from the single switch (refs #20)
`c38b34d` - docs(validate): fix the stale enumerations the Gate B review caught (refs #20)
`825a438` - docs(validate): describe the full validate chain, add test:run script (refs #20)
`2a44729` - fix(tests): skip the nested build in article-hero when dist is fresh (refs #20)
`8a67244` - fix(content): derive the schema locale default from defaultLocale (refs #20)
`f001b50` - fix(content): derive the frontmatter locale enum from the enabled locales (refs #20)
`e1152d3` - fix(ci): run the full test suite in validate so guards run automatically (refs #20)
`c53da8b` - docs(workflow): add the Regression Guard Rule (refs #20)
`dbb8498` - docs(agents): add the i18n exception to rule 5 (refs #20)
`d41cfc7` - fix(i18n): narrow locale types to enabled locales, type-check translations (refs #20)
`9ab36f5` - content: drop custom CTA footer, keep the standard article CTA
`d5752a8` - content: reframe description as a development sprint, not a screen test
`de79249` - content: add hero caption and illustrative-use disclaimer to the post-mortem
`0d5483a` - content: add hero image and AI-provenance disclosure to the sprint post-mortem
`fdf5ece` - content: export the one-week agentic sprint post-mortem to the blog
`d0b7fc7` - chore(deps): bump satori

## [v0.4.0] - 2026-11-01

Minor: the German edition ships. Every section except blog detail pages is
available under `/de/` with naturalised German copy, an honest provenance
disclosure in the editorial standards, and a German-chrome blog index that
lists the English posts until translated ones exist. Also lands the PR-free
`dev` workflow with its `post-merge` review hook, the pre-Gate-B SEO audit,
and the remaining lint/type cleanup.

### Features

- Publish the German locale across every section, blog detail pages excluded ([`8a4c245`](https://github.com/vshanbha/weshall-portfolio/commit/8a4c245))
- Complete the German translation placeholders ([`a0384f8`](https://github.com/vshanbha/weshall-portfolio/commit/a0384f8))
- Serve a German-chrome blog index listing the English posts behind an honest notice ([`fc5ac48`](https://github.com/vshanbha/weshall-portfolio/commit/fc5ac48))
- Keep the philosophy imperative one-liners in English and localise the detail prose per locale ([`13942fd`](https://github.com/vshanbha/weshall-portfolio/commit/13942fd))
- Disclose the German edition's provenance and the testimonial language policy in the editorial standards ([`690346b`](https://github.com/vshanbha/weshall-portfolio/commit/690346b))
- Add the philosophy page with the About principles split ([`b7c06f8`](https://github.com/vshanbha/weshall-portfolio/commit/b7c06f8))
- Point the featured blog flags at the buyer-facing posts ([`058c46e`](https://github.com/vshanbha/weshall-portfolio/commit/058c46e))

### Bug Fixes

- Generate locale OG images so every referenced `og:image` resolves, shorten German meta descriptions to within 160 characters, and localise the WebSite schema ([`0734f5e`](https://github.com/vshanbha/weshall-portfolio/commit/0734f5e))
- Keep the menu usable on slim mobile viewports, where the wider German labels pushed it off-screen ([`c1fca81`](https://github.com/vshanbha/weshall-portfolio/commit/c1fca81))
- Clear the remaining Velocity lint and type warnings, closing #11 ([`729e5db`](https://github.com/vshanbha/weshall-portfolio/commit/729e5db))
- Add the missing tenth commandment to the German philosophy variant ([`f32611c`](https://github.com/vshanbha/weshall-portfolio/commit/f32611c))
- Localise the BlogLayout header CTA ([`0a633ca`](https://github.com/vshanbha/weshall-portfolio/commit/0a633ca))
- Keep the brand tagline and hero lead-in English in every locale ([`1d71a63`](https://github.com/vshanbha/weshall-portfolio/commit/1d71a63))
- Use the job-portal term for technical leads in German ([`f4de006`](https://github.com/vshanbha/weshall-portfolio/commit/f4de006))
- Keep client testimonials verbatim in the language they were provided ([`11beab1`](https://github.com/vshanbha/weshall-portfolio/commit/11beab1))
- Shorten the German CTA to the native idiom ([`7f6434a`](https://github.com/vshanbha/weshall-portfolio/commit/7f6434a))
- Use "wandere" instead of the Denglish "trekken" in German copy ([`baf4f82`](https://github.com/vshanbha/weshall-portfolio/commit/baf4f82))
- Clear AI-writing tells from the new copy and state the testimonial language policy ([`1823c83`](https://github.com/vshanbha/weshall-portfolio/commit/1823c83), [`4e492fa`](https://github.com/vshanbha/weshall-portfolio/commit/4e492fa))
- Move the blog-index notice into the translation bundles; lead German testimonials with BauAI ([`77411ea`](https://github.com/vshanbha/weshall-portfolio/commit/77411ea))

### Content

- Unify the primary CTA label to "Let's talk" site-wide ([`8254ed4`](https://github.com/vshanbha/weshall-portfolio/commit/8254ed4))
- Rewrite the hero bridge and clear credentials from the right-hand card ([`847dd5d`](https://github.com/vshanbha/weshall-portfolio/commit/847dd5d))
- Rewrite the contact page around the free 15-minute call ([`8f50e59`](https://github.com/vshanbha/weshall-portfolio/commit/8f50e59))
- Add the services ladder CTA and situation headline ([`2af5e72`](https://github.com/vshanbha/weshall-portfolio/commit/2af5e72))
- Replace the footer title salad with the approved wedge ([`8bed18f`](https://github.com/vshanbha/weshall-portfolio/commit/8bed18f))
- Outcome-first case-study headlines on the home page ([`2d9786b`](https://github.com/vshanbha/weshall-portfolio/commit/2d9786b))
- Land the author-approved positioning review pass ([`8fc0e52`](https://github.com/vshanbha/weshall-portfolio/commit/8fc0e52), [`1a742f9`](https://github.com/vshanbha/weshall-portfolio/commit/1a742f9))

### Tests

- Cover the German locale and the English-only blog in e2e ([`8b55977`](https://github.com/vshanbha/weshall-portfolio/commit/8b55977))
- Scan the German pages with the WCAG axe suite ([`47f3093`](https://github.com/vshanbha/weshall-portfolio/commit/47f3093))

### Docs

- Add the SEO audit as a pre-Gate-B validation step ([`bf12794`](https://github.com/vshanbha/weshall-portfolio/commit/bf12794))
- Require PRs only for `dev` → `main`, add the `post-merge` review hook, and align the workflow documents ([`7b1a4fd`](https://github.com/vshanbha/weshall-portfolio/commit/7b1a4fd), [`73c707a`](https://github.com/vshanbha/weshall-portfolio/commit/73c707a))

### Chores

- Bump `astro` 7.2.8 → 7.3.3 ([`19d6e24`](https://github.com/vshanbha/weshall-portfolio/commit/19d6e24))

### Commits

`cede736` - chore: bump version to 0.4.0
`73c707a` - docs: align all workflow docs with the PR-free dev policy
`7b1a4fd` - docs: require PRs only for dev → main releases
`77411ea` - fix(i18n): move the blog notice into the translation bundles; lead German testimonials with BauAI
`bf12794` - docs: add the SEO audit as a pre-Gate-B validation step
`0734f5e` - fix(seo): generate locale OG images, shorten German descriptions, localise WebSite schema
`fc5ac48` - feat(blog): serve a German-chrome blog index listing the English posts
`1823c83` - fix(i18n): drop the testimonial clause and clear AI-writing tells from the new copy
`4e492fa` - fix(i18n): state the testimonial language policy as provided-language, not English-only
`690346b` - feat(i18n): disclose the German edition's provenance in the editorial standards
`f32611c` - fix(philosophy): add the missing tenth commandment to the German variant
`610cedf` - style(i18n): naturalise the German copy in context
`c1fca81` - fix(header): keep the menu usable on slim mobile viewports
`baf4f82` - fix(i18n): use 'wandere' instead of the Denglish 'trekken' in German copy
`7f6434a` - fix(i18n): shorten the German CTA to 'Gespräch vereinbaren'
`11beab1` - fix(i18n): keep client testimonials verbatim in English
`f4de006` - fix(i18n): use the job-portal term for technical leads in German
`1d71a63` - fix(i18n): keep the brand tagline English in every locale
`0a633ca` - fix(blog): localise the BlogLayout header CTA
`47f3093` - test(a11y): scan the German pages with the WCAG axe suite
`13942fd` - feat(philosophy): keep the imperative one-liners English, localise the detail
`729e5db` - fix(i18n): clear the remaining lint and type warnings (fixes #11)
`8b55977` - test(i18n): cover the German locale and the English-only blog
`a0384f8` - feat(i18n): complete the German translations
`8a4c245` - feat(i18n): publish the German locale with an English-only blog
`d444335` - review: clear Gate B findings from the agent pass
`edb01c7` - style: prettier pass over review-pass files
`c63d580` - tests: align guardrail assertions with the review-pass copy
`1a742f9` - copy: click-through review rulings — contact N3, closing band, vocabulary
`8cbb59f` - cta: route every Let's-talk action straight to the booking URL
`01485a3` - tests: align pinned assertions with the ruled copy
`9b99f91` - header: localise the primary CTA href
`8fc0e52` - copy: positioning review pass — brand copy ruled with the author
`9484377` - i18n: author-confirmed name transliteration — विशाल शानभाग
`6c866fb` - i18n: last inflected 'hire' word in mr (Gate B round-4 finding)
`0e25e69` - Fix Gate B round-3 findings in the translation pass
`a742772` - i18n: de/hi/mr translation pass + one-liner/meta keys
`313e364` - Referral one-liner on four surfaces; wedge into both meta slots
`cc51952` - docs: note that test and e2e must run sequentially
`9e2e47f` - tests: banned-label guardrails also scan page prose
`5332d54` - Prose links: brand colour via the wrapper class as CSS hook
`521ec97` - i18n: restore translated profile-button labels (Gate B finding)
`2238648` - Header: keep the CTA chip on one line below 640px
`d851532` - tests: update e2e spec to the rebuilt copy, add CTA guardrails
`e669985` - style: prettier-format philosophy page
`9d33200` - llms.txt: un-hold and rewrite to current reality
`058c46e` - Blog: point featured flags at the buyer-facing posts (Option A)
`b7c06f8` - About: principles split — set A plus link to a new philosophy page
`8bed18f` - Footer: replace the title salad with the approved wedge (copy-examples §4)
`2d9786b` - Home: outcome-first case-study headlines (copy-examples §3)
`2af5e72` - Services: ladder CTA, situation headline, de-banned abstraction
`8f50e59` - Contact: rewrite around the free 15-minute call (copy-examples §2)
`8254ed4` - CTAs: unify primary label to "Let's talk" site-wide
`847dd5d` - Hero: bridge v8 text and credential-free right-hand card
`19d6e24` - chore(deps): bump astro
`968a97a` - About: name the author on the page in all four locales

## [v0.3.5] - 2026-10-07

Patch: one dependency advisory fixed, formatting now enforced, and three
release-process gaps closed.

### Security

- Bump `sharp` 0.35.4 → 0.35.5, fixing GHSA-wq5f-xc86-pv6w (CVE-2026-96889, a vulnerability in the bundled librsvg) ([`38c6456`](https://github.com/vshanbha/weshall-portfolio/commit/38c6456))

One advisory remains: `braces`, which has no upstream fix — `3.0.3` is `latest`
on npm — and is a lint-time devDependency that never reaches the published site.

### Tooling

- Format the repo and enforce it: upgrade `prettier` 3.4 → 3.9.9 and `prettier-plugin-astro` 0.14.1 → 1.1.0, format 142 files, and add `format:check` to `validate` ([`1bb2e26`](https://github.com/vshanbha/weshall-portfolio/commit/1bb2e26))

The old plugin could not parse five `.astro` files at all, which is why the check
had been absent. Reformatting was verified not to change what the site renders:
no built HTML file differs in visible text, and the residual build differences
are per-build non-determinism (a random menu id per page, the RSS build date,
and which basename Astro picks for two byte-identical SVGs).

### Bug Fixes

- Verify the review agent's verdict instead of trusting its exit code — both failure modes had been observed in one day: exit 0 with no verdict when a session stalled, and exit 1 with `APPROVE` when it completed ([`89aa3ef`](https://github.com/vshanbha/weshall-portfolio/commit/89aa3ef))
- Make the early range check optional in the release runbook; skipping it no longer blocks tagging, since the check still runs at step 8 and skipping only moves it later ([`89aa3ef`](https://github.com/vshanbha/weshall-portfolio/commit/89aa3ef))
- Correct `skills/code-quality/SKILL.md`, which claimed `pnpm validate` ran `format:check` when it did not ([`89aa3ef`](https://github.com/vshanbha/weshall-portfolio/commit/89aa3ef))

### Commits

`38c6456` - chore(deps): bump sharp to ^0.35.5
`1bb2e26` - chore: format the repo and enforce it in validate
`89aa3ef` - fix: close three of the four gaps recorded after v0.3.4

## [v0.3.4] - 2026-10-06

Dependency advisories cut from 8 to 1, the release runbook's range rule
rewritten, the `v0.3.3` record backfilled by nine commits, and the
`agents.md` → `AGENTS.md` rename landed across code and docs.

Advisories first: `pnpm audit` against the `v0.3.3` lockfile reports 8 (2
critical, 3 high, 3 moderate); GitHub's alert view splits the same 8 as 2/2/4,
classifying `source-map-js` as moderate rather than high. Both agree on the
total.

That figure reads higher than the "38 to 4" recorded in v0.3.3. The advisory
database had grown since — `tinypool`, `source-map-js` and
`postcss-selector-parser` were not flagged when those overrides landed — so a
later audit of the same lockfile reported 7, and GitHub reported 8. Nothing
regressed; the count was re-measured against a newer database.

### Security

- Bump `vitest` 3.2.6 → 5.0.3, clearing `vitest`, `@vitest/mocker` and `tinypool` — including both critical `tinypool` advisories ([`8af54c2`](https://github.com/vshanbha/weshall-portfolio/commit/8af54c2))
- Resolve patched `http-cache-semantics` 4.2.0 → 4.3.0, `source-map-js` 1.2.1 → 1.2.2 and `postcss-selector-parser` 7.1.4 → 7.1.6 ([`dc5b4dc`](https://github.com/vshanbha/weshall-portfolio/commit/dc5b4dc))

One advisory survives: `braces`, with no upstream fix — `3.0.3` is `latest` on
npm — and a lint-time devDependency that never reaches the published site.

### Release runbook

Work discovered while cutting v0.3.4: the release process could not prove that a
changelog listed what a tag actually contained, and the runbook itself told the
operator to commit to `main` after tagging — which `AGENTS.md` forbids.

- Validate the range on `dev` before the release PR opens, so a gap is fixed
  where pushing is allowed and no commit to `main` is ever needed after tagging
  ([`de47b35`](https://github.com/vshanbha/weshall-portfolio/commit/de47b35))
- Require a merge commit and refuse to tag a squash or rebase merge — either
  silently breaks the bound the checks depend on, and both are enabled on this
  repo ([`b7e5a55`](https://github.com/vshanbha/weshall-portfolio/commit/b7e5a55),
  [`25a1ca0`](https://github.com/vshanbha/weshall-portfolio/commit/25a1ca0))
- Exempt commits touching `CHANGELOG.md` from the Commits list: a commit cannot
  contain its own hash, and a gap fix always edits the changelog, so one round
  closes the check ([`2c0cc06`](https://github.com/vshanbha/weshall-portfolio/commit/2c0cc06),
  [`6f8ac13`](https://github.com/vshanbha/weshall-portfolio/commit/6f8ac13))
- Single-source the anti-recursion rationale, which had been stated four times in
  forms that disagreed ([`8fd11d7`](https://github.com/vshanbha/weshall-portfolio/commit/8fd11d7),
  [`66e7a1d`](https://github.com/vshanbha/weshall-portfolio/commit/66e7a1d))
- Harden the guards against a partial write, an annotated tag, an empty range and
  short-hash drift — each found by extracting the documented commands and running
  them rather than reading them
  ([`ef84475`](https://github.com/vshanbha/weshall-portfolio/commit/ef84475),
  [`159122c`](https://github.com/vshanbha/weshall-portfolio/commit/159122c),
  [`a34fadb`](https://github.com/vshanbha/weshall-portfolio/commit/a34fadb),
  [`3ed58f3`](https://github.com/vshanbha/weshall-portfolio/commit/3ed58f3),
  [`e301116`](https://github.com/vshanbha/weshall-portfolio/commit/e301116),
  [`9554053`](https://github.com/vshanbha/weshall-portfolio/commit/9554053))

### Changelog

- Backfill the nine commits that appeared nowhere in the changelog, including the
  transitive overrides that took `pnpm audit` from 38 to 4 — without them
  v0.3.3 had no `### Security` section at all. A tenth commit, `5059b41`, was
  already listed under v0.3.2 and was moved rather than added
  ([`4c43aa7`](https://github.com/vshanbha/weshall-portfolio/commit/4c43aa7))
- Correct commit attribution and ordering found by the release checks
  ([`5c68008`](https://github.com/vshanbha/weshall-portfolio/commit/5c68008),
  [`3e18ce7`](https://github.com/vshanbha/weshall-portfolio/commit/3e18ce7))

### Bug Fixes

- Correct the `http-cache-semantics` claim in `SECURITY.md`, which had recorded it as unfixable on npm's `<0.0.0` advisory metadata ([`f833010`](https://github.com/vshanbha/weshall-portfolio/commit/f833010))

### Docs

- Rename `agents.md` → `AGENTS.md` across nine references. OpenCode V2's docs
  specify `AGENTS.md`, and the private vault already used that casing, so the two
  projects disagreed on the filename
  ([`823c1a7`](https://github.com/vshanbha/weshall-portfolio/commit/823c1a7)).
  Three published-article references were deferred to a content release, since
  they change live copy.
- Drop the advisories vitest 5.0.3 resolved ([`5c15d47`](https://github.com/vshanbha/weshall-portfolio/commit/5c15d47))
- Name the full `braces` dependency chain and date both advisory checks ([`47a52e6`](https://github.com/vshanbha/weshall-portfolio/commit/47a52e6), [`910f0b8`](https://github.com/vshanbha/weshall-portfolio/commit/910f0b8))

### Commits

`9554053` - fix(skill): remove release-end when verification fails
`e301116` - fix(skill): write release-end last so its existence means completion
`3ed58f3` - fix(skill): make the persistence guards detect what their messages claim
`a34fadb` - fix(skill): stop the persistence guard writing garbage, unwrap annotated tags
`6f8ac13` - fix(skill): close the guard's precision gaps and restate the exemption rule
`25a1ca0` - fix(skill): make the merge-commit rule enforceable and complete the rationale
`b7e5a55` - fix(skill): require a merge commit and repair three stale step references
`2c0cc06` - fix(skill): exempt on contact with CHANGELOG.md, not sole ownership
`de47b35` - refactor(release): validate the range before tagging, not after
`02eccad` - fix(skill): restore the list indent lost in the step 8 rewrite
`550df15` - docs(skill): tighten the guard-comment counterfactuals
`1e04f93` - docs(skill): correct three prose claims the Gate B pass measured
`ef84475` - fix(skill): fail loudly on missing LAST and correct the guard rationale
`43938dc` - fix(skill): guard LAST itself and stop duplicating the derivation
`159122c` - fix(skill): guard the main check block against an empty range
`8fd11d7` - fix(skill): single-source the range rationale and add a post-tag re-check
`66e7a1d` - fix(skill): qualify the follow-up commit claim for both range phases
`9d223ae` - fix(skill): end the range at the tag once a release is tagged
`4c43aa7` - fix(changelog): backfill the nine commits missing from v0.3.3
`d12c038` - fix(skill): close the prep-commit contradiction and harden the checks
`e585a3e` - fix(skill): scope the out-of-range check and resolve the prep-commit rule
`3e18ce7` - fix(changelog): make the Commits check verifiable and document its ordering
`dc4aaa6` - chore: bump version to 0.3.4
`5c68008` - fix(changelog): apply Gate B findings to the v0.3.4 entry
`438d0f0` - chore: release v0.3.4 changelog
`910f0b8` - docs(security): date the http-cache-semantics verification
`47a52e6` - docs(security): name the braces dependency chain and date the advisory check
`5c15d47` - docs(security): drop the vitest advisories, now resolved by vitest 5.0.3
`f833010` - docs(security): correct the http-cache-semantics claim and restate the advisory set
`dc5b4dc` - chore(deps): resolve patched http-cache-semantics, source-map-js, postcss-selector-parser
`8af54c2` - chore(deps): bump @vitest/mocker

## [v0.3.3] - 2026-10-05

### Features

- Record AI image provenance in a typed frontmatter object ([`f163c6c`](https://github.com/vshanbha/weshall-portfolio/commit/f163c6c))
- Surface AI publishing transparency to readers and machines ([`46e80a7`](https://github.com/vshanbha/weshall-portfolio/commit/46e80a7))
- Stamp IPTC/XMP provenance onto delivered images after build ([`503a30f`](https://github.com/vshanbha/weshall-portfolio/commit/503a30f))
- Enforce the editorial review gate in the content schema ([`66f35e6`](https://github.com/vshanbha/weshall-portfolio/commit/66f35e6))
- Home page story and testimonial sections, About page beliefs, locale translations ([`f951a0b`](https://github.com/vshanbha/weshall-portfolio/commit/f951a0b))
- Publish approved testimonial as the fifth home page client tab ([`b9ff8f4`](https://github.com/vshanbha/weshall-portfolio/commit/b9ff8f4))
- Promote _What I believe_ to an H2 section and link the companion article from the accordion ([`081be39`](https://github.com/vshanbha/weshall-portfolio/commit/081be39))

### Bug Fixes

- Clear the four WCAG 2.2 AA violations reported by axe ([`a282408`](https://github.com/vshanbha/weshall-portfolio/commit/a282408))
- Rename the About _What I do_ section to _How I build_ ([`5262b4b`](https://github.com/vshanbha/weshall-portfolio/commit/5262b4b))
- Collapse the commandments under _How I build_ by default in dormant locales ([`d4d7e3c`](https://github.com/vshanbha/weshall-portfolio/commit/d4d7e3c))
- Remove the hardcoded English _Read more_ fallback from Accordion ([`11f9d5f`](https://github.com/vshanbha/weshall-portfolio/commit/11f9d5f))
- Remove em dashes from commandments and quote attributions for ai-tells compliance ([`342f0c0`](https://github.com/vshanbha/weshall-portfolio/commit/342f0c0), [`b00d8f0`](https://github.com/vshanbha/weshall-portfolio/commit/b00d8f0), [`ddfed79`](https://github.com/vshanbha/weshall-portfolio/commit/ddfed79), [`a2570ff`](https://github.com/vshanbha/weshall-portfolio/commit/a2570ff))
- Fix grammar in the Ourish quote across dormant locales ([`c07bd3e`](https://github.com/vshanbha/weshall-portfolio/commit/c07bd3e), [`fec7011`](https://github.com/vshanbha/weshall-portfolio/commit/fec7011))
- Restore the Jcon talk and mentoring entries to the About speaking section ([`8cd0b3a`](https://github.com/vshanbha/weshall-portfolio/commit/8cd0b3a))

### Security

- Override transitive packages carrying known advisories — `pnpm audit` from 38 to 4 at release time ([`ae2e474`](https://github.com/vshanbha/weshall-portfolio/commit/ae2e474))
- Document the remaining advisories with GHSA links in `SECURITY.md` ([`2586146`](https://github.com/vshanbha/weshall-portfolio/commit/2586146))

### Tests

- Add axe WCAG 2.2 AA checks to the E2E suite, including the 404 page ([`6cd69d5`](https://github.com/vshanbha/weshall-portfolio/commit/6cd69d5), [`d5e2b10`](https://github.com/vshanbha/weshall-portfolio/commit/d5e2b10))
- Add blocking image provenance checks and build-output tests ([`fbf7399`](https://github.com/vshanbha/weshall-portfolio/commit/fbf7399))
- Extract JSON-LD blocks without a tag-matching regex ([`76c1e09`](https://github.com/vshanbha/weshall-portfolio/commit/76c1e09))
- Keep `astro preview` in the foreground so the Playwright webServer check succeeds ([`5d43e01`](https://github.com/vshanbha/weshall-portfolio/commit/5d43e01))
- Update the stale About page regex to _How I build_ ([`98ca202`](https://github.com/vshanbha/weshall-portfolio/commit/98ca202))
- Drop the C2PA tripwire and record the signing decision ([`c9a0bab`](https://github.com/vshanbha/weshall-portfolio/commit/c9a0bab))

### CI/CD

- Gate deployment on the Validate workflow ([`dbf6978`](https://github.com/vshanbha/weshall-portfolio/commit/dbf6978))
- Install a pinned ExifTool in the deploy build, kept inside its source tree ([`620c61c`](https://github.com/vshanbha/weshall-portfolio/commit/620c61c), [`7fe3d7a`](https://github.com/vshanbha/weshall-portfolio/commit/7fe3d7a))

### Chores

- Bump the `npm_and_yarn` group: `astro` 7.1.0 → 7.2.8, `js-yaml` 4.3.0 → 4.3.2, `svgo` 4.0.2 → 4.1.0 ([`32d5c64`](https://github.com/vshanbha/weshall-portfolio/commit/32d5c64))
- Raise `sharp` to ^0.35.4 to satisfy the Astro 7.2.8 minimum ([`c2db45e`](https://github.com/vshanbha/weshall-portfolio/commit/c2db45e))
- Add a PR template recording the Gate B review ([`701baad`](https://github.com/vshanbha/weshall-portfolio/commit/701baad))
- Migrate OpenCode configuration to V2 ([`b22fb94`](https://github.com/vshanbha/weshall-portfolio/commit/b22fb94))
- Move the commandments under _What I do_, collapse by default, update testimonials ([`8fe41a0`](https://github.com/vshanbha/weshall-portfolio/commit/8fe41a0))

### Docs

- Document how to run the Gate B review agent ([`33ce8ee`](https://github.com/vshanbha/weshall-portfolio/commit/33ce8ee))
- Correct the review-agent guidance against the reviewer's findings ([`f3a4e5e`](https://github.com/vshanbha/weshall-portfolio/commit/f3a4e5e))
- Close the review-agent guidance contradictions ([`2357f4a`](https://github.com/vshanbha/weshall-portfolio/commit/2357f4a))
- Use current OpenCode V2 names and settle the Gate B wording ([`7e7bda8`](https://github.com/vshanbha/weshall-portfolio/commit/7e7bda8))
- Fix the Prettier regression and the shell/permission ambiguity ([`bde06b2`](https://github.com/vshanbha/weshall-portfolio/commit/bde06b2))
- Record where the provenance note's Oops hero values come from ([`a42211c`](https://github.com/vshanbha/weshall-portfolio/commit/a42211c))
- Correct two claims the re-review caught in the provenance note ([`08cf195`](https://github.com/vshanbha/weshall-portfolio/commit/08cf195))
- Correct the Accordion JSDoc for the href/linkText contract ([`56b4592`](https://github.com/vshanbha/weshall-portfolio/commit/56b4592))

### Commits

`2586146` - docs(security): record the four advisories with no upstream fix
`ae2e474` - chore(deps): override transitive packages with known advisories
`314ee7d` - docs(skill): tighten the deploy verification wording
`84298ea` - docs(skill): correct the deploy trigger in the release runbook
`cc4a5a2` - docs(skill): reconcile release-pr ordering with the dev-first release flow
`e66fa6f` - docs(changelog): record the v0.3.3 version bump commit
`dbd28ff` - chore: bump version to 0.3.3
`a494925` - fix(changelog): move 547fd2e and 817eb66 into the v0.3.1 commits list
`c0a685d` - fix(changelog): correct commit attribution and backfill omissions
`87633e6` - chore: release v0.3.3 changelog, backfill v0.3.1 and v0.3.2
`5d43e01` - test(e2e): keep astro preview in foreground for Playwright
`c2db45e` - chore(deps): raise sharp to ^0.35.4 for astro 7.2.8 minimum
`921bd9e` - feat(home): publish approved BauAI testimonial as fifth client tab (private tracker issue #14)
`27aed8a` - Restore Jcon talk and mentoring entries to About speaking section (private tracker issue #5)
`32d5c64` - chore(deps): bump the npm_and_yarn group across 1 directory with 3 updates
`bde06b2` - docs: fix the Prettier regression and the shell/permission ambiguity
`7e7bda8` - docs: use current OpenCode V2 names and settle the Gate B wording
`2357f4a` - docs: close the review-agent guidance contradictions
`f3a4e5e` - docs: correct the review-agent guidance against the reviewer's findings
`33ce8ee` - docs: document how to run the Gate B review agent
`08cf195` - docs: correct two claims the re-review caught in the provenance note
`a42211c` - docs: record where the Oops hero's provenance values come from
`d5e2b10` - test: include the 404 page in the axe scan
`6cd69d5` - test: add axe WCAG 2.2 AA checks to the e2e suite
`a282408` - fix(a11y): clear the four WCAG 2.2 AA violations axe reports
`c9a0bab` - test: drop the C2PA tripwire and record the signing decision
`dbf6978` - ci: gate deployment on the Validate workflow
`76c1e09` - test: extract JSON-LD blocks without a tag-matching regex
`7fe3d7a` - ci: keep ExifTool inside its source tree so Image::ExifTool resolves
`620c61c` - ci: install pinned ExifTool in the deploy build
`701baad` - docs: add a PR template with a recorded Gate B review
`66f35e6` - feat(content): enforce the editorial review gate in the schema
`fbf7399` - test: add blocking provenance checks, CI workflow and docs
`503a30f` - feat: stamp IPTC/XMP provenance onto delivered images after build
`46e80a7` - feat: surface AI publishing transparency to readers and machines
`f163c6c` - feat(content): record AI image provenance in a typed frontmatter object
`b22fb94` - opencode migrated to v2
`56b4592` - docs: correct Accordion JSDoc for href/linkText contract
`11f9d5f` - fix: remove hardcoded English 'Read more' fallback from Accordion
`081be39` - feat: promote What I believe to H2 section + link companion article from accordion
`98ca202` - test: update stale About page regex to 'How I build'
`5262b4b` - fix: rename About 'What I do' section to 'How I build'
`d4d7e3c` - fix: collapse commandments in dormant locales, rename E2E test
`8fe41a0` - refactor: move commandments under What I do, collapse by default, update testimonials
`fec7011` - fix: grammar in Ourish quote across dormant locales
`c07bd3e` - fix: grammar in Ourish quote — 'is delivering' → 'in delivering'
`ddfed79` - fix: replace em dash in Ourish role across all dormant locale files
`a2570ff` - fix: replace em dash in Ourish testimonial role with comma
`342f0c0` - fix: remove remaining em dashes from quote attributions in commandments
`b00d8f0` - fix: remove em dashes from What I Believe commandments (ai-tells compliance)
`f951a0b` - session: home page stories + testimonials, about page beliefs, translations, opencode config
`5059b41` - chore: bump version to 0.3.2

## [v0.3.2] - 2026-08-28

### Bug Fixes

- Replace the em-dash with a dash separator in page titles and remove the duplicate site name ([`13fdb81`](https://github.com/vshanbha/weshall-portfolio/commit/13fdb81))
- Simplify title construction and add the missing tagline translations for de/hi/mr ([`9daaf32`](https://github.com/vshanbha/weshall-portfolio/commit/9daaf32))

### Chores

- Bump `sharp` to ^0.35.1 and fix E2E to run against the production build ([`71bbabb`](https://github.com/vshanbha/weshall-portfolio/commit/71bbabb))
- Change the planning model to MiMo V2.5 ([`9a6d093`](https://github.com/vshanbha/weshall-portfolio/commit/9a6d093))

### Commits

`9daaf32` - fix: simplify title construction, add missing tagline translations for de/hi/mr
`13fdb81` - fix: replace em-dash with dash separator in page titles, remove duplicate site name
`9a6d093` - chore: change planning model to MiMo V2.5
`845d10d` - publishing date of article modified since this is a republishing of an old article
`71bbabb` - fix(deps): bump sharp to ^0.35.1, fix e2e to run against production build

## [v0.3.1] - 2026-08-17

### Bug Fixes

- Resolve SEO audit #27 findings: hreflang trailing slash, absolute image URLs, publisher logo, title typo, redirect shim metadata ([`f83e5da`](https://github.com/vshanbha/weshall-portfolio/commit/f83e5da))
- Remove the dead `SearchAction` code from the WebSite schema ([`feb75aa`](https://github.com/vshanbha/weshall-portfolio/commit/feb75aa))
- Add a desktop scorecard image and captions to the _How this site was built_ article ([`006bcb0`](https://github.com/vshanbha/weshall-portfolio/commit/006bcb0))
- Fix frontmatter to match the portfolio schema ([`019bb1e`](https://github.com/vshanbha/weshall-portfolio/commit/019bb1e))
- Remove an orphaned `<hr>` in the marathon article ([`8dd8f51`](https://github.com/vshanbha/weshall-portfolio/commit/8dd8f51))
- Restore frontmatter `image` fields for blog list cards ([`49f6ab7`](https://github.com/vshanbha/weshall-portfolio/commit/49f6ab7))
- Wire `heroCaption` through the content schema ([`e39f917`](https://github.com/vshanbha/weshall-portfolio/commit/e39f917))
- Clean up `heroCaption` per code review ([`17f4627`](https://github.com/vshanbha/weshall-portfolio/commit/17f4627))

### Features

- Accurate reading time from word count, with caption unit tests ([`d475ba8`](https://github.com/vshanbha/weshall-portfolio/commit/d475ba8))

- Move the standard CTA to BlogLayout and add a `caption` prop to ArticleHero ([`8f04d87`](https://github.com/vshanbha/weshall-portfolio/commit/8f04d87))
- Add the standard CTA to all articles ([`30946be`](https://github.com/vshanbha/weshall-portfolio/commit/30946be))
- Convert 4 articles from MD to MDX for inline image captions ([`5144f9f`](https://github.com/vshanbha/weshall-portfolio/commit/5144f9f))
- Use the Image component in MDX bodies, avoiding duplicate hero images ([`15fd40c`](https://github.com/vshanbha/weshall-portfolio/commit/15fd40c))
- Convert remaining markdown images to the Image component ([`3cc9317`](https://github.com/vshanbha/weshall-portfolio/commit/3cc9317))

### Content

- Add the tech stack selection article and cross-pollinate tags ([`8e2cbdd`](https://github.com/vshanbha/weshall-portfolio/commit/8e2cbdd))
- Add a short eulogy article with a cross-link ([`fd87359`](https://github.com/vshanbha/weshall-portfolio/commit/fd87359))
- Add the Solr/Zookeeper scaling article ([`1eafd91`](https://github.com/vshanbha/weshall-portfolio/commit/1eafd91))
- Mark 3 articles as featured ([`0efcc3f`](https://github.com/vshanbha/weshall-portfolio/commit/0efcc3f))
- Add the custom domain CNAME ([`d1b622d`](https://github.com/vshanbha/weshall-portfolio/commit/d1b622d))
- Republish an article and correct its publishing date ([`547fd2e`](https://github.com/vshanbha/weshall-portfolio/commit/547fd2e))
- Remove numbers from image captions ([`817eb66`](https://github.com/vshanbha/weshall-portfolio/commit/817eb66))

### Tests

- Add an E2E test for the blog article CTA ([`f054c8c`](https://github.com/vshanbha/weshall-portfolio/commit/f054c8c))
- Add a hero caption negative test ([`7c56a93`](https://github.com/vshanbha/weshall-portfolio/commit/7c56a93))
- Update the caption test to match the revised text ([`0947425`](https://github.com/vshanbha/weshall-portfolio/commit/0947425))

### Chores

- Bump `sharp` in the `npm_and_yarn` group ([`2a8c651`](https://github.com/vshanbha/weshall-portfolio/commit/2a8c651))
- Add the `@/` path alias to the Vitest config ([`d91eb75`](https://github.com/vshanbha/weshall-portfolio/commit/d91eb75), [`87ddab0`](https://github.com/vshanbha/weshall-portfolio/commit/87ddab0))

### Commits

`8e2cbdd` - Add tech stack selection article + cross-pollinate tags
`fd87359` - feat: add SO eulogy short article (Medium cross-link)
`5144f9f` - refactor: convert 4 articles from MD to MDX for inline image captions
`15fd40c` - fix: use Image component in MDX bodies, avoid duplicate hero images
`3cc9317` - fix: convert remaining markdown images to Image component
`30946be` - content: add standard CTA to all articles
`8f04d87` - refactor: move CTA to BlogLayout, add caption prop to ArticleHero
`49f6ab7` - fix: restore frontmatter image fields for blog list cards
`1eafd91` - Add Solr/Zookeeper scaling article (Type B from Medium)
`0efcc3f` - Mark 3 articles as featured
`019bb1e` - Fix frontmatter to match portfolio schema
`d1b622d` - Create CNAME
`547fd2e` - new article re-published
`817eb66` - removed numbers from image captions
`f83e5da` - fix(seo): resolve audit #27 findings — hreflang trailing slash, absolute image URLs, publisher logo, title typo, redirect shim metadata
`feb75aa` - fix(seo): remove dead SearchAction code from WebSite schema
`006bcb0` - fix(content): add desktop scorecard image and captions to how-this-site-was-built article
`e39f917` - feat: wire heroCaption through content schema, add positive test
`17f4627` - fix: clean up heroCaption per code review
`d475ba8` - feat: accurate reading time from word count, caption unit tests
`f054c8c` - test: add E2E test for blog article CTA
`7c56a93` - test: add hero caption negative test
`0947425` - fix: update caption test to match revised text
`8dd8f51` - fix: remove orphaned hr in marathon article
`87ddab0` - fix: add @/ path alias to vitest config for test imports
`d91eb75` - chore: add @/ path alias to vitest config
`2a8c651` - chore(deps): bump sharp in the npm_and_yarn group across 1 directory
`fc40caf` - chore: release v0.3.1

## [v0.3.0] - 2026-08-06

### Bug Fixes

- Resolve SEO audit #23: BlogPosting JSON-LD `/undefined/` URL, hreflang pointing to blog index, sitemap duplicate entries, breadcrumb terminal URL ([`5f68ef1`](https://github.com/vshanbha/weshall-portfolio/commit/5f68ef1))
- Remove duplicate `<link rel="canonical">` from BaseLayout.astro ([`64a9616`](https://github.com/vshanbha/weshall-portfolio/commit/64a9616))
- Use `siteConfig.url` consistently instead of `Astro.site` across SEO.astro, [...slug].astro, BlogLayout.astro ([`64a9616`](https://github.com/vshanbha/weshall-portfolio/commit/64a9616))
- Change `og:locale` from `en_US` to `en_GB` ([`64a9616`](https://github.com/vshanbha/weshall-portfolio/commit/64a9616))
- Add `/sitemap.xml` redirect to `/sitemap-index.xml` via Astro config ([`a241a7b`](https://github.com/vshanbha/weshall-portfolio/commit/a241a7b))
- Eliminate visible 'Redirecting' flash on locale routes ([`d3a598c`](https://github.com/vshanbha/weshall-portfolio/commit/d3a598c))
- Align trailing slashes and breadcrumb schema URLs ([`ac40af1`](https://github.com/vshanbha/weshall-portfolio/commit/ac40af1))
- Restore de/hi/mr locale stubs with type-safe suppression ([`cf976d5`](https://github.com/vshanbha/weshall-portfolio/commit/cf976d5))
- Resolve pre-existing lint and type errors blocking validation gate ([`4e2c288`](https://github.com/vshanbha/weshall-portfolio/commit/4e2c288))

### Features

- Add git hooks: pre-commit validation, post-commit agentic review, pre-push E2E gate ([`9d15bd5`](https://github.com/vshanbha/weshall-portfolio/commit/9d15bd5))
- Add review-agent wrapper for opencode/claude/codex ([`b3a5f5b`](https://github.com/vshanbha/weshall-portfolio/commit/b3a5f5b))

### Tests

- Add E2E coverage for BlogPosting URL, hreflang, canonical count, og:locale, breadcrumbs ([`08b8409`](https://github.com/vshanbha/weshall-portfolio/commit/08b8409), [`5fb33bc`](https://github.com/vshanbha/weshall-portfolio/commit/5fb33bc))
- Add build-output tests for sitemap canonical URLs and redirect page ([`3664230`](https://github.com/vshanbha/weshall-portfolio/commit/3664230))

### Chores

- Add `agents.md` commandment #5: preserve half-done work ([`1ccffe2`](https://github.com/vshanbha/weshall-portfolio/commit/1ccffe2))
- Add TODO comments to widened locale types ([`c1d5f5b`](https://github.com/vshanbha/weshall-portfolio/commit/c1d5f5b))
- Update workflow diagram for pre-push branch gate ([`10cd31b`](https://github.com/vshanbha/weshall-portfolio/commit/10cd31b))

### Commits

`5fb33bc` - test: add E2E assertions for canonical tag count and og:locale
`64a9616` - fix: resolve remaining SEO audit items from #23
`3664230` - test: add build-output test for /sitemap.xml redirect (H1)
`a241a7b` - fix: add /sitemap.xml redirect via Astro config (H1)
`d3a598c` - fix: transparent locale redirect — eliminate visible 'Redirecting' message
`ac40af1` - fix: harden sitemap tests, align trailing slashes and breadcrumb schema URLs
`08b8409` - test: add E2E coverage for SEO fixes and harden sitemap filter
`5f68ef1` - fix: resolve SEO audit issues #23

## [v0.2.1] - 2026-07-25

### Content

- Publish bye-bye-wordpress-part-1 article ([`d6e2c24`](https://github.com/vshanbha/weshall-portfolio/commit/d6e2c24))
- Publish run-further-than-a-marathon article ([`a6982c7`](https://github.com/vshanbha/weshall-portfolio/commit/a6982c7))
- Publish oops-i-deleted-it-again article ([`bcc146b`](https://github.com/vshanbha/weshall-portfolio/commit/bcc146b))

### Bug Fixes

- Article #2, Split Hero, redirect fixes, legal pages under [lang] ([`d5ec129`](https://github.com/vshanbha/weshall-portfolio/commit/d5ec129))
- E2E tests for root-level 301 redirects ([`4df5319`](https://github.com/vshanbha/weshall-portfolio/commit/4df5319))
- Fix root-level 404s: Astro redirects config, move legal pages under [lang] ([`d1f4608`](https://github.com/vshanbha/weshall-portfolio/commit/d1f4608))

### Commits

`d6e2c24` - v0.2.1: publish bye-bye-wordpress-part-1
`d5ec129` - v0.2.1: Article #2, Split Hero, redirect fixes, legal pages under [lang], E2E tests
`4df5319` - Add E2E tests for root-level 301 redirects
`d1f4608` - Fix root-level 404s: Astro redirects config, move legal pages under [lang]/

## [v0.2.0] - 2026-07-24

### Content

- Publish how-this-site-was-built-with-astro article ([`23bf3bf`](https://github.com/vshanbha/weshall-portfolio/commit/23bf3bf))

### Chores

- Bump version to 0.2.0 for Astro 7 upgrade and new article ([`bc9c6e9`](https://github.com/vshanbha/weshall-portfolio/commit/bc9c6e9))

### Commits

`bc9c6e9` - chore: bump version to 0.2.0 for Astro 7 upgrade and new article
`23bf3bf` - publish: how-this-site-was-built-with-astro article

## [v0.1.2] - 2026-07-20

### Bug Fixes

- Remove meta refresh tags from redirect stubs (use JS-only redirect) ([`4f6b086`](https://github.com/vshanbha/weshall-portfolio/commit/4f6b086))
- Align sitemap and i18n config to single locale (en), fixes hreflang conflicts ([`4f6b086`](https://github.com/vshanbha/weshall-portfolio/commit/4f6b086))
- Remove duplicate `<title>` from redirect stubs ([`4f6b086`](https://github.com/vshanbha/weshall-portfolio/commit/4f6b086))
- Homepage title now reads "We Shall Build — Build What Matters — We Shall Build" ([`4f6b086`](https://github.com/vshanbha/weshall-portfolio/commit/4f6b086))
- CTA button props passed explicitly at call sites ([`4f6b086`](https://github.com/vshanbha/weshall-portfolio/commit/4f6b086))

### Features

- Add `llms.txt` for AI crawler discoverability ([`4f6b086`](https://github.com/vshanbha/weshall-portfolio/commit/4f6b086))

### Commits

`4f6b086` - SEO audit fixes: remove meta refresh, align sitemap to single locale, fix homepage title, add llms.txt, pass CTA via props

## [v0.1.1] - 2026-07-20

### Content

- First blog article: ZeroClaw setup guide ([`060019a`](https://github.com/vshanbha/weshall-portfolio/commit/060019a))
- Article hero image, style guide polish ([`11cca30`](https://github.com/vshanbha/weshall-portfolio/commit/11cca30))

### Features

- About page (v8) with origin, career arc, speaking, articles ([`07b5aee`](https://github.com/vshanbha/weshall-portfolio/commit/07b5aee))
- Home page (v2) with brand-led hero and engagement story cards ([`07b5aee`](https://github.com/vshanbha/weshall-portfolio/commit/07b5aee))
- Services page with sounding board CTA ([`80c534c`](https://github.com/vshanbha/weshall-portfolio/commit/80c534c))
- Contact page redesign (LinkedIn + Upwork) ([`f05a612`](https://github.com/vshanbha/weshall-portfolio/commit/f05a612))
- Compliance pages: `/impressum`, `/datenschutz` ([`9aadfac`](https://github.com/vshanbha/weshall-portfolio/commit/9aadfac))

### Bug Fixes

- Hero heading sizing (Tailwind Preflight h1 reset) ([`cede637`](https://github.com/vshanbha/weshall-portfolio/commit/cede637))
- Story card href cleanup (404 links removed) ([`ecfb498`](https://github.com/vshanbha/weshall-portfolio/commit/ecfb498))
- Sounding board session duration: 60-min only across all locales ([`3f39350`](https://github.com/vshanbha/weshall-portfolio/commit/3f39350))
- BlogLayout image type narrowed to match content layer ([`3f39350`](https://github.com/vshanbha/weshall-portfolio/commit/3f39350))

### Chores

- GitHub comment policy for public repo ([`9aadfac`](https://github.com/vshanbha/weshall-portfolio/commit/9aadfac))
- Article publishing conventions in `agents.md` ([`060019a`](https://github.com/vshanbha/weshall-portfolio/commit/060019a))
- Branching policy for blog content exports ([`24ae86f`](https://github.com/vshanbha/weshall-portfolio/commit/24ae86f))

### Commits

`24ae86f` - docs: add feature/article branch policy for blog content exports
`d56cad8` - dark logo png for use at places where svg is not supported
`1480949` - fix: TypeScript errors, home page stub, and template type issues
`80c534c` - update nav.config.ts: replace stale Work/Approach with Services
`f05a612` - feat: contact page redesign, shortened story cards, mobile header fix
`060019a` - zeroclaw: first article export + agents.md publishing conventions
`9aadfac` - Launch prep: compliance pages, story card links removed, GitHub comment policy
`84cf2b4` - test: E2E coverage for impressum, datenschutz, and footer legal links
`cede637` - fix: hero heading sizing on all locales
`0edddb6` - refactor: adopt Velocity-standard i18n routing
`ecfb498` - remove dead story card href fields
`04d4f21` - QA round: language selector styling, translation clean-up, contact page reorg
`c07b0aa` - Update E2E tests: remove de/hi/mr locale tests
`d58ce56` - Blog: remove site name from article title, render hero image in article header
`c3e23d9` - more updates to troubleshooting
`11cca30` - Polish ZeroClaw article per style guide
`88e1bb9` - fix: sounding board session duration (60-min only), article image type
`3f39350` - fix: sounding board session duration, article image type
