# Design System — "The Personal Archive"

An Internet Archive-inspired system for a personal portfolio: a quiet library on the web, built from paper, ink, plain rules, and an unreasonable belief that everything deserves a permanent link.

> **Not affiliated with the Internet Archive.** The site borrows the *idea* of a public archive — not its identity, wordmark, or data.

## 1. Direction

**North star: "A reading room for one person's output."**

The site is a small, hand-catalogued collection. Pages are records; projects are items; the visual archive is a holdings list; the tech radar is an assessment file. Chrome is a dark library counter over an off-white desk, with white catalogue cards pinned to it.

Institutional, not editorial: Helvetica instead of serifs, 1px rules instead of shadows, library blue instead of decorative accent, metadata in monospace. The personality lives in the copy — dry notes from an archive that knows it is a personal website.

Three properties to preserve:

1. **Catalogued, not curated.** Everything is listed, including the failures.
2. **Utilitarian, not austere.** Dense, readable, obviously made for use.
3. **Quietly funny.** Jokes sit in notes and metadata, never in the way of the content.

## 2. Tokens

Every colour lives in one place: the `:root` block at the top of `src/theme/ia.css`. Nothing below it, and nothing in `src/components/`, may contain a colour literal — `src/theme/__tests__/tokens.test.js` fails if one appears. There is no generated CSS, no JS palette, and no second layer to drift out of sync.

| Token | Value | Role |
| --- | --- | --- |
| `--ia-ink` | `#2c2c2c` | Body text, headings |
| `--ia-ink-strong` | `#222` | Near-black: chrome, caption text, code borders |
| `--ia-ink-soft` | `#666` | Secondary text, descriptions, metadata |
| `--ia-muted` | `#999` | Decorative icons, inactive chrome |
| `--ia-surface` | `#fff` | Cards, panels, image plates |
| `--ia-page` | `#fbfbfd` | Page canvas |
| `--ia-field` | `#f5f5f7` | Inputs, code blocks |
| `--ia-rule` | `#ccc` | The 1px boundary |
| `--ia-rule-faint` | `#e6e6e6` | Inner dividers |
| `--ia-link` | `#4b64ff` | Links, focus, active nav |
| `--ia-blue` | `#33569e` | Primary buttons, record hover |
| `--ia-blue-dark` | `#24407a` | Primary hover |
| `--ia-category` | `#9d3f6f` | Category labels (muted plum) |
| `--ia-book` | `#faab3c` | Collection glyphs |
| `--ia-yellow` | `#f9bf3b` | Archivist's notes, loader bar |
| `--ia-green` | `#2f6b4f` | Status: active, radar adopt |
| `--ia-danger`, `--ia-danger-tint` | `#d0021b`, `#b3261e` | Errors |
| `--ia-chart-trial` / `-assess` / `-hold` | `#5c9a94` / `#c9973c` / `#a9554b` | Radar rings |
| `--ia-chrome`, `--ia-chrome-sub` | `#222`, `#333` | Top bar, subnav, footer |
| `--ia-chrome-border` / `-divider` / `-line` | `#3c3c3c` / `#444` / `#555` | Chrome hairlines and control borders |
| `--ia-chrome-text`, `--ia-chrome-text-soft` | `#ccc`, `#aaa` | Chrome text |
| `--ia-overlay-hover` / `-pressed` / `--ia-scrim` | 4% / 8% / 40% black | Hover, pressed, modal scrim |

Rules:

- **No pure black, no gradients.** Depth comes from white surfaces on the page colour.
- **0px radius everywhere.** Square corners are the archive's binding.
- **One rule weight.** 1px for boundaries; 2px only under a page-level section heading or the item "Full text" label.
- **Light only.** There is no night mode, theme switcher, or contrast toggle.
- Two font stacks only: `--font-ui` (Helvetica) and `--font-mono` (SFMono family).

## 3. Typography

| Role | Family | Size / weight | Token or class |
| --- | --- | --- | --- |
| Page title (collection) | UI | `clamp(1.625rem, 2.8vw, 2rem)` / 500 | `h1`, `.ia-collection-title` |
| Page title (item) | UI | `clamp(1.75rem, 2.8vw, 1.875rem)` / 700 | `.ia-collection-head__title` |
| Section title | UI | `1.5rem` / 700, `-0.02em` | `.ia-ledger-title` |
| Section title (home) | UI | `24px` / 400, 1px underline | `.ia-section-title` |
| Record title | UI | `0.9375rem` / 600 | `.ledger-title`, `.featured-card h3`, `.editorial-card-title` |
| Body | UI | 14px / 1.43 page, `0.9375rem` / 1.6 prose | `body`, `.readme-content` |
| Metadata | Mono | `0.6875rem` / 400 | `.ia-meta-list`, `.ledger-meta`, `.overline` |
| Note | UI | `0.75rem` / 400, 1.5 | `.ia-note`, `.ia-side-box__note` |

- Metadata is **not uppercase**. Identifiers, counts, and dates are lowercase monospace.
- Uppercase is reserved for chrome: main nav, subnav, wordmark, section kickers, form labels, pager labels. It never appears on a heading, a record title, or a metadata value.
- The only italic is the muted second clause of the landing headline; `.italic` covers the two places that need one.
- Body copy is left-aligned; `.text-center` is for empty states.

## 4. Chrome

### Top bar (`Header.jsx`)

One dark band plus a subnav on every page.

1. **Bar** — `#222`, 50px (40px at ≤900px): 27×30 building mark; wordmark set as two stacked lines ("Manas'" / "Archive", 11px uppercase, second line 700 at 0.14em); primary nav (Home, Projects, Gallery, Directory) as 13px uppercase links with a 3px bottom rule when active; a 30px bordered "Search" button that opens the command palette; an account icon linking to the directory.
2. **Subnav** — `#333`, 7px vertical padding: Tech Radar, Firefox Add-ons, Résumé, Email — 12px uppercase in `#aaa`, hidden below 900px.

Search is a **button disguised as a field**: it looks like the archive's search input but opens the real command palette. Do not add a second search implementation.

On mobile: mark + wordmark + hamburger; the menu opens as full-width rows on `#333` with bottom hairlines, and Escape closes it.

### Footer (`SiteFooter.jsx`)

`#333`: one row of social links plus a metadata row (name · personal archive, "Not affiliated with the Internet Archive."). It sticks to the bottom of the viewport on short pages via `.ia-page-shell > .site-footer { margin-top: auto }`.

## 5. Page anatomy

**Home** (`LandingPage.jsx`)

```
chrome
└─ .ia-collection (max 1170)
   ├─ CollectionHeader (.ia-collection-hero)
   │   ├─ crumbs: Archive › Collections › Home
   │   ├─ grid: title + description + stat strip + actions │ metadata dl (270px)
   │   └─ .ia-note
   ├─ .ia-section × 4 — Featured items · Technology holdings (radar) ·
   │   Recent additions (compact timeline) · Digitized media (gallery)
   │   each: kicker, 24px title with 1px rule, mono note
   └─ closing line: "End of collection…"
```

**Projects** (`Projects.jsx`) — crumbs, `.ia-collection-head` (glyph, title, byline, action buttons), then `.ia-collection-layout`: a main column with metadata dl, description and note plus the search/sort/chip toolbar and the ledger; a 300px aside with "Collection statistics", "In Collections", "Catalogued by". Ledger rows group under `.ledger-year` headings (2px underline); each row is a white record with a 64px plate, title, two-line description and mono meta.

**Item** (`ProjectDetail.jsx`)

```
crumbs · H1 + byline + Favorite / Share / Source
.ia-item-layout: article (1fr) │ aside (320px)
  article: metadata dl → description → "Full text" 2px label → README → usage chart
  aside:   stars / users box · Access options · In Collections · Uploaded by + note
pager (previous │ next)
```

The README is the item's full text, not a blog post: measure near 72ch, monospace code blocks, tables scroll horizontally.

**Gallery** — `CollectionHeader`, then a 4-column grid of 150px rows (3 at ≤900px, 2 at ≤600px) with dense packing. Three items or fewer switch to `.gallery-grid--compact`: 3 columns, 220px rows, uniform cells. Hover or focus reveals a caption of mediatype · year; videos autoplay muted, loop, and carry a `▶` badge.

**Directory** (`LinkTree.jsx`) — `CollectionHeader`, then numbered rows (CSS counter) separated by 1px rules.

**Radar** (`TechRadar.jsx`) — `CollectionHeader`, ring filter chips, a 700px-wide SVG (quadrants, rings, focusable blips), and a details panel listing key repositories and related projects.

## 6. Components

| Component | Rules |
| --- | --- |
| **Buttons** (`.btn`) | 1px rule, white surface, 13px Helvetica, square. `.btn-primary` is `--ia-blue` with white 600 text. Hover on secondary: blue border and text. Never uppercase. |
| **Links** | `--ia-link`, no underline at rest, 3px-offset underline on hover. Section headings stay ink. |
| **Chips** (`.chip`) | 12px, square, 1px rule; `.chip-primary` is a 12% accent tint with accent border and text. Counts live in the label (`Web App · 7`). |
| **Inputs** | 32–34px, white, 1px rule; focus turns the rule blue. |
| **Records** (`.ledger-row`) | White row, 1px rule, stacked with `-1px` overlap so neighbours share a line. 64px plate; title 600; two-line clamped description; mono meta. |
| **Featured** (`.featured-grid`) | 3 columns desktop, 2 from 600–899px, 1 below. 150px white plate, no grayscale or zoom. `embedded` renders the same grid without the section wrapper. |
| **Panels** (`.ia-side-box`, `.surface-card`) | White, 1px rule, 12–20px padding. No shadow, no radius. |
| **Notes** (`.ia-note`) | 4px yellow left rule, 14% yellow wash, `--ia-note-ink` text, 12px, one or two dry sentences. |
| **Stats** (`.ia-hero__stats`) | Inline cells under a hairline; value 20px, label 12px. |
| **Command palette** | kbar portal: white square panel, 1px ink border, pale search header, 3px accent left rule on the active row. |
| **Shortcuts dialog** | `.modal-backdrop` fixed scrim, centred white panel, rows with `kbd` badges. |
| **Loader** | "Loading page…" + "Retrieving item from the archive. Please do not tap the glass." + a 120×3px yellow bar. |

## 7. Voice

The archive has a personality: tired, precise, fond of the collection, aware that it is overkill. Jokes are **annotations**, never interruptions.

- One joke per page — in the note, the footer, an empty state, or a microcopy line. Never in a nav label or a primary heading.
- Deadpan, not wacky. "Metadata incomplete" is funnier than "LOL oops".
- Self-deprecating, never reader-hostile: the target is the archive, the projects, or the process.
- Archival vocabulary: holdings, accession, finding aid, reading room, catalogued, digitized, item, collection, permanent link, OCR, metadata.
- Never claim IA affiliation; the chrome and footer disclaimers stay.
- Keep the facts. Names, stars, users, dates and links are real; jokes wrap them, never replace them.

Shipped examples: "The finding aid is complete. The finding aid is also mostly vibes." · "The Hold ring is not a failure. It is a retirement home with excellent Wi-Fi." · "This item is available for reading. Whether it still runs is a separate collection." · "We are not responsible for the content of external sites. We are barely responsible for the content of this one."

## 8. Motion

- Entrance-only fades, 8–16px rises, 0.4–0.6s, `once: true`. Gallery items stagger 30ms, capped at eight.
- No parallax, tickers, marquees, hover bounce, or decorative loops. The skeleton pulse is the only repeating animation.
- `prefers-reduced-motion: reduce` collapses every CSS animation and transition to 0.01ms and disables smooth scrolling (global block at the top of `ia.css`). `<MotionConfig reducedMotion="user">` in `main.jsx` does the same for Motion-driven components, so an individual component does not need its own guard.
- Hover is an enhancement: every row is a real link and fully usable without it.

## 9. Accessibility

Measured contrast ratios:

| Pair | Ratio |
| --- | --- |
| `--ia-ink` on `--ia-surface` | 13.97:1 |
| `--ia-ink-soft` on `--ia-surface` | 5.74:1 |
| `--ia-chrome-text` on `--ia-chrome` | 9.91:1 |
| `--ia-chrome-text-soft` on `--ia-chrome-sub` | 5.44:1 |
| `--ia-link` on `--ia-surface` | 4.60:1 |
| `--ia-category` on `--ia-surface` | 6.22:1 |

All pass WCAG AA for the sizes they are used at. Focus is a 2px `--ia-link` outline with 2px offset; inputs also turn their rule blue; radar blips take a 3px ink ring when focused. Images carry `alt`, gallery items are keyboard-activatable, icons are `aria-hidden` or labelled buttons, and the skip link jumps to `#main-content`. Routes are code-split; no third-party UI kit styles the chrome.

## 10. Enforcement

Three rules are machine-checked, because prose alone did not hold them (`src/theme/__tests__/tokens.test.js`):

1. Every `var(--…)` used in `ia.css` or in components is declared in the token block.
2. No colour literal exists outside that block — in CSS or in component style props.
3. Every class a component applies has a rule in `ia.css`, and every rule has a consumer, with a short whitelist for behaviour hooks (`kbar-*`, `radar-label`, `compact`, …).

## 11. Do's and Don'ts

**Do**

- Put records in white boxes on the page colour, separated by 1px rules.
- Use mono for anything that acts as an identifier or a count.
- Keep navigation dark, content light, links blue.
- Let one dry note carry the page's humour.
- Reuse `CollectionHeader`, `Header`, `SiteFooter`, `.ia-collection`, `.ia-note`.
- Add a token to `:root` before using a new colour.

**Don't**

- Add serif headlines, sepia accents, paper grain, medallions, or decorative timelines.
- Use shadows, rounded corners, backdrop blur, glassmorphism, gradients, or floating action buttons.
- Uppercase a heading, a record title, or a metadata value.
- Turn jokes into the interface, or ship more than one per page.
- Copy IA's wordmark or branding for the personal site.
- Add a colour literal outside `:root`, or a class without a rule.
- Extend the layout-utility block at the bottom of `ia.css`; put new spacing in a component class.
