# Project Standards & Best Practices

The full text of the project's standards that [`AGENTS.md`](../AGENTS.md)
defers to. AGENTS.md is injected into every session and stays lean; this is
the standards document it points to — read both before starting any task.
Section headings are kept identical to their former AGENTS.md names so
checklists and cross-references (Gate B, skills, docs) keep working.

## Operational Principles

- **AI Safety:** AI agents may draft components, propose styling, and suggest content structure. They must NOT deploy directly, alter production configuration, or bypass human review.
- **Data Integrity:** Agents MUST NOT delete, move, rename, or otherwise modify files or directory structures without explicit, prior user approval for each specific action.
- **Shell Command Integrity:** All shell commands must be executed independently. Do not chain commands using operators like `&&`, `;`, `||`, or pipes `|` when multiple distinct actions are involved. Each command must be proposed and approved separately.
- **No Secrets in Code:** Never commit environment variables, API keys, or secrets. Use `.env` (gitignored) and reference `.env.example` for documentation.
- **Locale Integrity:** When modifying translation files (`src/i18n/translations/*.ts`), existing translations in non-English locales (de, hi, mr) must be preserved. Never replace a language-specific translation with English text. If new content needs to be added to a locale file and no translation exists, add the English text as a placeholder AND flag it in a comment (e.g. `// TODO: translate`). For brand names that appear in all locales, transliterate into the target script (e.g. Devanagari for hi/mr) rather than keeping Roman script. See [`docs/LOCALES.md`](LOCALES.md) for the current locale state (hi/mr are aspirational) and the language-activation checklist.
- **String Integrity:** All user-facing strings must come from the translation bundles via `t()` / `useTranslations()` (`@/i18n`) — never hardcoded in a page or component; the string equivalent of the colours/design-tokens rule. Redirect shims and the 404 page included. For a new string, add the key to `src/i18n/translations/en.ts` first — `satisfies SiteStrings` then names every locale file that needs it, and non-English placeholders get `// TODO: translate` per Locale Integrity. The shim/404 clause is machine-guarded by `tests/build/shim-strings.test.ts`; the rest is enforced at review and in the SEO/i18n audit. Branding constants (the site name in `src/config/site.config.ts`) are configuration, not prose.

## Astro Technical Standards (Iron Laws)

These are **mandatory** for all agents working on this project:

| Law                        | Rule                                                                                                                           |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **Zero-JS by Default**     | Use `.astro` components for static content. Framework components (React, Svelte) only for interactive islands.                 |
| **Strictly Typed Content** | Content Collections must use Zod schemas via `defineCollection()`. Never skip schema validation.                               |
| **Intentional Hydration**  | Always specify `client:*` directives explicitly (e.g. `client:load`, `client:idle`, `client:visible`). Never rely on defaults. |
| **Image Optimisation**     | Never use raw `<img>` tags. Always use `<Image />` or `getImage()` from `astro:assets`.                                        |
| **No Untyped Content**     | Never use `Astro.glob()`. Always use `getCollection()` / `getEntry()` from `astro:content`.                                    |
| **Typed Environment**      | Use `astro:env` for type-safe environment variables. Never use `process.env`.                                                  |

Full reference: the `astro-specialist` skill's technical standards, held in the author's private vault (outside this repository).

## Conventions

- **Language:** Use British and Indian English (e.g., 'Modelling', 'Analysed', 'Harmonise') in all user-facing content. Avoid American English spellings.
- **Dates:** British order. Take the BCP-47 tag from `intlDateTags` (`src/i18n/config.ts`), never a raw locale string, and pin `timeZone: 'UTC'` — content dates are UTC midnight. Permitted renderings:
  - `17 Dec 2026` — English skill cards; German skill cards `17. Dez. 2026` (both `month: 'short'`).
  - `17 December 2026` — the blog via `formatDate` for English content. A `locale: de` article will get `17. Dezember 2026` from the same helper once the blog components pass the entry's locale (none does yet — until then every blog date uses the English form, including on `/de/blog`, which lists English posts).
  - Never: the US `Dec 17, 2026` in any locale, or `de-DE` medium's numeric `17.12.2026`.
- **Source Attribution:** When referencing external sources, provide direct, clickable links/URLs. Validate links before presenting.
- **Component Naming:** Follow Velocity patterns — PascalCase for component files, colocated with `.tsx` extension.
- **Styling:** Use Tailwind CSS v4 utility classes. Do not hardcode colours — use design tokens from `src/styles/tokens/`.
- **TypeScript:** Strict mode (`astro/tsconfigs/strict`). Use the `@/` path alias for imports from `src/`.
- **Imports:** Use path aliases — `import { Button } from '@/components/ui'` rather than relative paths.
- **Inline JSON:** Serialise inline `<script type="application/json">` payloads through `escapeInlineJson()` (`src/lib/inline-json.ts`) — never `set:html={JSON.stringify(...)}` directly. The `define:vars` exemption is documented in that file.

## Pre-Commit Best-Practice Pass

Run this pass over the full diff before the feature branch merges. Every item is a question asked of the diff; where a detailed rule already lives elsewhere, the item points at it.

### Claims and Types

- **Claims stay true:** every comment, JSDoc line, test name and assertion message you add describes what the code beside it actually does. When a comment states an output (a date shape, an error text), paste the real output next to it.
- **Types at the boundary, not casts to silence:** validate external data (frontmatter, JSON payloads) with Zod; model variants as discriminated unions with an exhaustive switch; `satisfies` for literal shapes; no `any`, no `!` on a value that can be absent (see the `code-quality` skill).
- **No dead weight:** no unused imports or exports, no commented-out code, no leftover `console.log` or debug output.
- **Docs ride along:** a behaviour change updates every doc, comment and JSDoc example that quotes it in the same commit.

### Shape of the Change

- **Reuse before you write:** before hand-rolling a parser, formatter, path builder or date helper, search `src/lib`, `src/i18n` and `package.json`.
- **Follow the closest sibling:** find the existing implementation of the same thing and match its pattern, naming and tests.
- **Scope discipline:** one concern per commit. A drive-by refactor or unrelated bug gets its own commit or issue; a pre-existing defect the change exposes in the same code path is in scope.
- **Sweep the siblings:** after fixing a pattern in one place, grep for it repo-wide and fix or record every sibling in the same change.
- **Stack facts come from the docs, not memory:** for Astro APIs, check the official documentation instead of trusting recall; use the Astro Docs MCP server (`search_astro_docs`) when the session has it, otherwise <https://docs.astro.build> directly.

### Tests

- **Prove every guard:** for each new test, stash the fix, watch the test fail, restore (see _Regression Guard Rule_ in [`AgentWorkflow.md`](AgentWorkflow.md)).
- **Deterministic:** pin time zone and locale (see the Dates convention above), never the real clock, network or an untamed filesystem; mock at the boundary (see the `testing` skill).
- **Edge and error paths**, not just the happy path; one behaviour per test, named for the behaviour; assertions that fail on a wrong value, not only on a crash.
- **E2E:** one user journey per test, `data-testid` selectors, idempotent.

### Before the Commit

- **UI change → accessibility and strings:** semantic elements, labels, focus states, alt text that does not repeat adjacent visible text, every user-facing string via `t()` (see the `accessibility` skill and String Integrity above).
- **Full local suite:** `pnpm validate`; `pnpm test:e2e` before the merge push (Quality Matrix in [`AgentWorkflow.md`](AgentWorkflow.md)).
- **Read the diff as the reviewer:** one full pass over `git diff dev...HEAD` with this list in hand before merging.
- **Commit message says why, not what.**
