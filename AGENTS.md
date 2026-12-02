# AGENTS.md — Project Guide

## Overview

`modern-portfolio` is Manas Doshi's ([`moodynooby`](https://github.com/moodynooby)) personal portfolio — an archive-styled catalogue of projects, a gallery, a link directory, and a tech radar.

- **Content-driven:** portfolio data lives in `src/content/*.json`. To add or change projects, gallery, or socials, edit JSON — not components.
- **Design:** read [DESIGN.md](./DESIGN.md) before any UI change, and check its §11 "Don'ts" before finishing. The non-negotiables are 0px radius, no shadows or blur, `#222` chrome over a `#fbfbfd` page, `#ccc` hairlines, Helvetica + monospace, light mode only.

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start Vite on port 5173 |
| `pnpm build` | Build to `dist/` (must pass before finishing) |
| `pnpm lint` | Biome auto-fix lint + format |
| `pnpm biome check <files>` | Check specific files only |
| `pnpm test` / `pnpm typecheck` | Vitest / `tsc --noEmit` |
| `pnpm preview` | Serve the built output |

Run `pnpm biome check` on changed files and `pnpm build` for non-trivial changes. Pre-commit runs lint, typecheck, and tests.

## Architecture

**Stack:** React 19 + Vite 8 SPA, React Router 7, `lucide-react`, `motion`, `kbar`, `react-markdown` + `remark-gfm`, Cloudinary, `yet-another-react-lightbox`, React Compiler. One hand-written stylesheet; no Tailwind, no CSS-in-JS, no CSS build step.

| Path | Role |
| --- | --- |
| `src/routes.jsx` | Route table (`APP_ROUTES`) and nav list (`NAV_ITEMS`), all lazy-loaded |
| `src/components/` | Route and shared UI (Header, SiteFooter, CollectionHeader, ProjectCard, …) |
| `src/config/` | `sections.js` (in-page section ids), `commands.jsx` (palette actions), `storage.js` (localStorage keys + cache TTLs), `site.js` (URLs) |
| `src/content/` | Portfolio JSON: `projects.json`, `images.json`, `socialLinks.json` |
| `src/contexts/`, `src/hooks/` | Bookmarks context and data hooks (`useGithubData`, `useReadme`, `useCloudinaryImages`, …) |
| `src/theme/ia.css` | The entire design system: tokens, base layer, chrome, page vocabulary |
| `src/utils/` | Pure helpers (cloudinary, githubUtils, projects, sorting, statsHistory) |
| `src/main.jsx` | Providers, router, command palette, error boundary |

**Routing:** add a page to `APP_ROUTES` in `src/routes.jsx` (set `nav: true` to put it in the header). Routes are `/`, `/projects`, `/projects/:projectName`, `/gallery`, `/links`, `/radar`. `src/config/sections.js` only holds ids for in-page jump targets used by the command palette.

## Content

- **Projects (`src/content/projects.json`):** `{ year, githubName, tagline, category, addonId?, chromeStatsId? }`. `githubName` is the repo name, the route slug, and the GitHub API key. `category`: `Web App | Browser Extension | Game | AI Tool | Computer Vision`. Taglines are short and factual, ~110 characters, no markdown.
- **Gallery:** fetched at runtime from Cloudinary by the `gallery` tag (`utils/cloudinary.js`); Resource List must be enabled in Cloudinary security. Items are `image` or `video` resources.
- **Social links (`src/content/socialLinks.json`):** `{ link, alt, id }`. `id` (`github`, `linkedin`, `instagram`, `addons`, `email`) is the stable key for icons and palette actions — never derive behaviour from `alt`.

## Design System

Full docs: [DESIGN.md](./DESIGN.md). In short:

- **Colours exist only in the `:root` block at the top of `src/theme/ia.css`.** Everything else references them with `var(--ia-*)`. There is no palette generator; adding a colour means adding a token.
- `src/theme/__tests__/tokens.test.js` enforces this, plus two more invariants: every `var()` resolves, and every class a component applies has a rule (and every rule has a consumer).
- Prefer the existing vocabulary (`ia-page-shell`, `ia-collection`, `ia-section`, `ia-meta-list`, `.btn`, `.chip`, `.note`) over new inline styles.
- The layout utilities at the bottom of `ia.css` are a **closed set**. Do not add to them; put new spacing in a component class.
- No Tailwind: class names like `flex`, `gap-2`, `mb-4` only work because that block defines them. Inventing a new utility does nothing.

## Code Conventions

- ES2024 JSX, tabs (2-space visual indent), double quotes, semicolons, spaces in braces and around arrows.
- Imports: builtin → external → internal; use the `@/` alias.
- Single default export per component (PascalCase); named exports for utils and config. camelCase for functions and variables.
- PropTypes required on components. Unused vars are errors (`_` args exempt). No debug `console.log`.
- Honour Rules of Hooks and `exhaustive-deps`. Keep data logic in hooks; components stay presentational.

## Quality Gates

1. `pnpm biome check <changed files>` — clean.
2. `pnpm build` — passes.
3. `pnpm test` and `pnpm typecheck` — green (the token test is part of `pnpm test`).
4. No stray `console.log`; no colour literal outside the `:root` token block; no class without a rule.
