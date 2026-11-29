<p align="center">
  <img src="src/assets/branding/logomark.svg" alt="We shall build" width="100" />
</p>

<p align="center">
  <strong>We shall build</strong> — Build what matters.
</p>

<p align="center">
  <a href="https://astro.build"><img src="https://img.shields.io/badge/Astro-7.0-bc52ee?logo=astro&logoColor=white" alt="Astro" /></a>
  <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind-4.0-38bdf8?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" /></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white" alt="TypeScript" /></a>
</p>

---

## About

**We shall build** is the public site of **Vishal Shanbhag**, a two-time founder and hands-on senior software architect. The site is the work, written up: learnings, knowledge sharing and engineering philosophy from twenty years of building and deploying software in production. The ways to work together start with a free fifteen-minute call. Built on the [Velocity](https://github.com/southwellmedia/velocity) template.

---

## Tech Stack

- **Framework:** [Astro 7](https://astro.build)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com)
- **Language:** [TypeScript](https://www.typescriptlang.org)
- **Template:** [Velocity](https://github.com/southwellmedia/velocity)

---

## Commands

| Command               | Description                                             |
| --------------------- | ------------------------------------------------------- |
| `pnpm dev`            | Start dev server                                        |
| `pnpm build`          | Production build                                        |
| `pnpm preview`        | Preview production build                                |
| `pnpm preview status` | Check if a preview server is running                    |
| `pnpm preview logs`   | View logs from a background preview server (`--follow`) |
| `pnpm preview stop`   | Stop a running preview server                           |
| `pnpm check`          | Astro type checker                                      |
| `pnpm lint`           | ESLint                                                  |
| `pnpm format`         | Prettier                                                |
| `pnpm validate`       | Format + lint + check + build + tests (full validation) |
| `pnpm test`           | Vitest                                                  |
| `pnpm test:e2e`       | Playwright E2E                                          |

> **Note:** run `pnpm preview …` from the project directory (`portfolio/`) — the workspace root has no `package.json`, and pnpm will fail with `Command "preview" not found`. A preview server survives its launching shell whenever it runs in the background: pass `pnpm preview --background`, or let Astro decide — it auto-backgrounds in an agent session, so `Ctrl+C` will not stop it there. Either way, `status`, `logs` and `stop` manage it via its lock file. To keep it in the foreground despite that auto-backgrounding, set `ASTRO_PREVIEW_BACKGROUND=1` (as `playwright.config.ts` does) — an explicit `--background` still wins — or start with `--ignore-lock` (that instance skips the lock file, so `stop`/`status`/`logs` will not see it — `Ctrl+C` will).

---

## Deployment

See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for detailed deployment instructions.

### Quick Start (Local Development)

1. Copy a deployment template:

   ```bash
   cp .env.gh-pages .env
   ```

2. Update `SITE_URL` to `http://localhost:4321` in `.env`:

   ```bash
   SITE_URL=http://localhost:4321
   BASE_PATH=/
   PLAYWRIGHT_BASE_URL=http://localhost:4321
   ```

3. Start development server:
   ```bash
   pnpm dev
   ```

Site will be available at http://localhost:4321

---

## Languages

- English (default)
- German (Deutsch)

Hindi and Marathi translation files exist but are not enabled yet — activation is one line in `src/i18n/config.ts` (see issue #20).

---

## License

Proprietary — see [LICENSE](LICENSE) for details. Includes third-party software under [MIT License](LICENSE) (Velocity template by Southwell Media).

---

## Security

See [SECURITY.md](SECURITY.md) for privacy rules and data classification policies.

---

## Acknowledgements

Built with [Velocity](https://github.com/southwellmedia/velocity) by [Southwell Media](https://southwellmedia.com). Licensed under [MIT](LICENSE).
