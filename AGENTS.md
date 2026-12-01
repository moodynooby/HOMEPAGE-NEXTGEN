# AGENTS.md — Project Guide

## Overview

`modern-portfolio` is Manas Doshi's ([`moodynooby`](https://github.com/moodynooby)) personal portfolio — an editorial "living archive" for projects, gallery, and links.

- **Content-driven:** portfolio data lives in `src/content/*.json`. To add/update projects, gallery, or socials, edit JSON — not components.
- **Design:** read [DESIGN.md](./DESIGN.md) before any UI change. Non-negotiable: 0px radius, no shadows, `#222` chrome on warm paper, `#c9c8c2` hairlines, Helvetica Neue / monospace pairing, light mode only. Pass [§11 "Don'ts"](./DESIGN.md) before finishing (no serifs, sepia accents, grain, medallions, rounded corners, glassmorphism, gradients, FABs, icon-as-heading, filler metadata, uppercase-every-label, or hard-coded hex outside `src/theme/`).

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Generate palette CSS, start Vite (port 5173) |
| `pnpm build` | Generate palette CSS, build to `dist/` (must pass before finishing) |
| `pnpm generate:palette` | Regenerate `src/theme/palette.generated.css` from `palette.js` |
| `pnpm lint` | Biome auto-fix lint + format |
| `pnpm biome check <files>` | Check specific files only |
| `pnpm test` / `pnpm typecheck` | Vitest / `tsc --noEmit` |
| `pnpm run preview` | Serve built output |

Run `pnpm biome check` on changed files and `pnpm build` for non-trivial changes. Pre-commit runs lint, typecheck, and tests.

## Architecture

**Stack:** React 19 + Vite 8 SPA, React Router 7, `lucide-react`, `motion`, `kbar`, `react-markdown` + `remark-gfm`, Cloudinary, `yet-another-react-lightbox`, React Compiler.

| Path | Role |
| --- | --- |
| `src/components/` | Route/shared UI (Header, SiteFooter, CollectionHeader, ProjectCard, …) |
| `src/config/sections.js` | Routes + nav ordering source of truth (`SECTIONS`, `showInNav`) |
| `src/content/` | Portfolio JSON: `projects.json`, `images.json`, `socialLinks.json` |
| `src/contexts/`, `src/hooks/` | Shared state and data hooks (`useGithubData`, `useReadme`, `useCloudinaryImages`, …) |
| `src/theme/` | `palette.js` authoring, generated palette CSS, `ia.css` site chrome |
| `src/utils/` | Pure helpers (cloudinary, githubUtils, projects, sorting, statsHistory) |
| `src/App.jsx` | Router + lazy-loaded page routes |

**Routing:** Add sections via `SECTIONS` in `src/config/sections.js` and wire in `App.jsx`. Home scrolls through nav sections; `/links` is standalone; `/projects/:projectId` is the detail page.

## Content

- **Projects (`src/content/projects.json`):** `{ year, githubName, tagline, category, addonId? }`. `githubName` is the repo name, route slug, and API key. `category`: `Web App | Browser Extension | Game | AI Tool | Computer Vision`. Taglines are short, factual, ~110 chars, no markdown.
- **Gallery:** fetched at runtime from Cloudinary by `gallery` tag (`utils/cloudinary.js`); Resource List must be enabled in Cloudinary security.
- **Social links (`src/content/socialLinks.json`):** `{ link, alt, id }`. `id` (`github`, `linkedin`, `instagram`, `addons`, `email`) is the stable key for icons/command palette — don't derive from `alt`.

## Design System

Full docs: [DESIGN.md](./DESIGN.md). Colors are authored only in `src/theme/palette.js`; `generate-palette-css.js` emits `palette.generated.css` before dev/build. Use CSS vars (`--color-text-primary`, `--color-background-body`, `--color-border`, …), never hard-coded hex. Prefer IA vocabulary/classes from `src/theme/ia.css` (`ia-page-shell`, `ia-collection`, `ia-section`, `ia-meta-list`, `.btn`, `.chip`, `.input`) over new inline styles.

## Code Conventions

- ES2024 JSX, tabs (2-space visual indent), double quotes, semicolons, spaces in braces/around arrows.
- Imports: builtin → external → internal; use `@/` alias.
- Single default export per component (PascalCase); named exports for utils. camelCase functions/vars.
- PropTypes required on components. Unused vars error (`_` args exempt). No debug `console.log`.
- Honor Rules of Hooks / `exhaustive-deps`. Keep data logic in hooks, components presentational.

## Quality Gates

1. `pnpm biome check <changed files>` — clean.
2. `pnpm build` — passes.
3. `pnpm test` and `pnpm typecheck` — green.
4. No stray `console.log`; no hard-coded colors outside theme tokens.
