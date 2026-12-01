# Design System — "The Personal Archive"

An Internet Archive-inspired system for a personal portfolio: a quiet library on the web, built from paper, ink, plain rules, and an unreasonable belief that everything deserves a permanent link.

> **Not affiliated with the Internet Archive.** The site borrows the *idea* of a public archive — not its identity, wordmark, or data. The original item-page replica now lives outside this repository.

## 1. Overview & Creative Direction

**North Star: "A reading room for one person's output."**

The site is a small, hand-catalogued collection. Pages are records; projects are items; the visual archive is a holdings list; the tech radar is an assessment file. Chrome is a dark library counter (top nav) over a warm paper desk (canvas), with white catalogue cards pinned to it.

The aesthetic is deliberately institutional, not editorial: Helvetica instead of serifs, thin gray rules instead of shadows, blue links instead of decorative accents, metadata set in monospace. The personality comes from the copy — dry, self-aware notes from a fictional archive that knows it is a personal website.

Three feelings to preserve:

1. **Catalogued, not curated.** Everything is listed, including the failures.
2. **Utilitarian, not austere.** Dense, readable, and obviously made for use.
3. **Quietly funny.** Jokes live in notes and metadata, never in the way of the content.

## 2. Design Principles

1. **Records over cards.** Every entry is a row or a boxed record, not a floating marketing tile.
2. **Rules over shadows.** Structure comes from 1px lines and white surfaces on paper. There is no elevation.
3. **Metadata is part of the design.** Labels and values are always visible; the archive explains itself.
4. **Links look like links.** Blue, underlined on hover, never disguised as buttons unless they perform an action.
5. **Jokes are annotations.** Humour appears in notes, captions, and microcopy. Headings and navigation stay legible and sincere.

## 3. Design Tokens

Palette values are authored once in `src/theme/palette.js`. `scripts/generate-palette-css.js` publishes them on `:root` before dev/build, and `src/index.css` maps the legacy names onto the IA tokens the pages actually render. The global site layer, including the chrome, lives in `src/theme/ia.css`.

Rendered site token values:

| Token | Value | Usage |
| --- | --- | --- |
| `--color-text-primary` | `#1a1a1a` | Ink |
| `--color-text-secondary` | `#5a5a56` | Metadata, captions |
| `--color-accent` | `#33569e` | Links, active states |
| `--color-background-body` | `#f7f6f2` | Paper canvas |
| `--color-background-surface` | `#ffffff` | Records, panels |
| `--color-border` | `#c9c8c2` | The 1px rule |
| `--color-overlay-hover` | `rgba(26, 26, 26, 0.05)` | Row hover |
| `--color-overlay-pressed` | `rgba(26, 26, 26, 0.1)` | Keys, pressed states |

Local chrome tokens in `ia.css`:

| Token | Value | Usage |
| --- | --- | --- |
| `--ia-chrome` | `#222` | Top navigation, footer |
| `--ia-chrome-soft` | `#333` | Subnav, mobile menu |
| `--ia-blue` | `#33569e` | Primary actions, focus |
| `--ia-category` | `#9d3f6f` | Category labels (muted plum) |
| `--ia-yellow` | `#f9bf3b` | Archivist's notes, loader bar |
| `--font-ui` | Helvetica Neue, Helvetica, Arial | All interface and body text |
| `--font-mono` | SFMono-Regular, ui-monospace, Menlo | Metadata, identifiers, dates |

Rules:

- **No pure black and no gradients.** Ink is `#1a1a1a`; depth comes from white paper on warm paper.
- **0px radius everywhere.** Square corners are the archive's binding.
- **One rule weight.** 1px for boundaries, 2px only under a page-level section heading.
- **Light only.** There is no night mode, theme switcher, or contrast toggle; the archive is a reading room by day.

## 4. Typography

Two stacks only: Helvetica for interface and body text, the monospace stack for metadata and identifiers. No serif display type.

| Role | Family | Size / weight | Usage |
| --- | --- | --- | --- |
| Page title | Helvetica | `clamp(1.75–2.5rem)` / 700, `-.02em` | Collection title, item title |
| Section heading | Helvetica | `1.0625–1.25rem` / 700 | "Featured Items", year groups, panels |
| Body | Helvetica | `0.9375rem` / 400, 1.6 | Descriptions, README |
| Record title | Helvetica | `1.0625rem` / 600 | Project names, link labels |
| Metadata | Mono | `0.6875rem` / 400 | Identifiers, dates, counts, labels |
| Note | Helvetica | `0.75rem` / 400 | Archivist's jokes, warnings |

Usage notes:

- Metadata is **not uppercase**. It is lowercase monospace with a label, the way a finding aid reads.
- Headings never italicise for style; the only italic is the muted second clause in the landing headline.
- Body copy is left-aligned. No centered paragraphs.
- Links inherit blue; section headings stay ink.

## 5. Chrome

### Top navigation (`Header.jsx`)

Two dark bands above every page except the replica:

1. **Counter bar** (`#222`, 62px): building mark (25×28) + "Manas Doshi" wordmark with `PERSONAL ARCHIVE` micro-label; a 32px white search field with an `All` scope cell that opens the command palette; text links to Projects, Gallery, Directory, Radar; a light `Résumé` button.
2. **Subnav** (`#333`, 34px): `Archive › Collections` breadcrumb on the left, and the disclaimer "A personal collection. Not affiliated with the Internet Archive." on the right.

On mobile (<900px): mark + wordmark, search icon, hamburger. The menu opens as full-width 42px rows on `#333` with the IA media glyphs, plus social icons.

Search is a **button disguised as a field**: it looks like the archive's search input, but activating it opens the real command palette. Do not add a second search implementation.

### Footer (`SiteFooter.jsx`)

Dark `#222`, four columns: brand + disclaimer + joke, Collections, Finding Aids, Elsewhere, then a mono legal row (`© year`, "Best viewed in any browser. We are a library, not a company."). Every page except the replica ends with it.

## 6. Page Anatomy

### Collection page (Home, Projects, Gallery, Directory, Radar)

```
dark chrome
└─ .ia-collection (max 1100)
   ├─ .ia-collection-hero          white box, 1px rule
   │  ├─ crumbs: Archive › Collections › <section>
   │  ├─ grid: title + description  |  Collection metadata (dl, mono)
   │  └─ .ia-note                   yellow-left-rule archivist's joke
   ├─ section label / filters / rows
   └─ SiteFooter
```

- The hero is the only large white panel at the top; nothing floats.
- The metadata sidebar is 250px on desktop, stacked on mobile; six fields maximum, identifiers in mono.
- The note is where the joke goes. One per page. Never inside a heading.
- Year groups in the project ledger are **2px-underlined headings**, not medallions or a timeline spine.

### Item page (project detail)

```
crumbs
H1 project name · category · tagline
byline (year · language · stars · users) + Source / Add-on actions
└─ .ia-item-layout: article (minmax 0,1fr) | aside (260px)
   ├─ "Full text" 2px rule + "README · OCR by a very confident intern"
   ├─ rendered README / usage chart
   └─ aside: "Item metadata" dl + source/add-on buttons + note
pager
footer
```

The README is the item's full text, not a blog post: keep the measure near 72ch, preserve the mono code blocks, and let tables scroll.

### The external replica

The item-page replica is maintained outside this repository in a sibling `archive-replica` checkout. It uses IA's real items, tokens, icon font, and layout; nothing in this codebase imports from it.

## 7. Components

| Component | Rules |
| --- | --- |
| **Buttons** | 1px rule, white surface, 13px Helvetica, square. Primary: `--ia-blue` fill, white text, 600. Hover: blue border/text on secondary buttons. Never uppercase. |
| **Links** | `--color-accent`, no underline at rest, underline on hover with 3px offset. Section headings stay ink. |
| **Chips / filters** | 12px, square, 1px rule, white; selected = 12% accent tint + accent border/text. Counts inside the label (`Web App · 7`). |
| **Inputs** | 32–34px tall, white, 1px rule; focus turns the rule blue. Placeholder `--color-text-secondary`. |
| **Records** | White row, 1px rule, stacked with `-1px` overlap so adjacent rows share a line. 64px white thumbnail plate; title blue; two-line tagline; mono meta. |
| **Featured items** | 3-column white cards on desktop, 2 on tablet, 1 on mobile. 130px white image plate; no grayscale filter or zoom. Embedded mode: 2-column grid when `embedded` prop is true, with highlighted cards bordered in chart-adopt. |
| **Gallery** | Tight 10px grid, square cells, 1px rule, no filters; hover shows a pale caption with mediatype + year. Compact grid: when <=3 items, uses compact layout with variable large/tall cards and delayed staggered entrance. |
| **Panels** | White, 1px rule, 12–20px padding. No shadow, no radius. |
| **Notes** | 4px yellow left rule, faint yellow wash, 12px text, 1–2 sentences, dry. |
| **Stats strip** | White strip between rules, divided by 1px cells; value in Helvetica 1.5rem, label in mono. |
| **Command palette** | White square panel, 1px dark rule, pale search header, 3px accent left rule on the active row. |
| **Loader** | "Loading page…" + "Retrieving item from the archive. Please do not tap the glass." + yellow bar. |

## 8. Voice & Jokes

The archive has a personality: tired, precise, fond of the collection, aware that it is overkill. Jokes must be **annotations**, not interruptions.

Rules:

- **One joke per page**, in the note, footer, empty state, or a microcopy line. Never in a navigation label or a primary heading.
- **Deadpan, not wacky.** "Metadata incomplete" is funnier than "LOL oops".
- **Self-deprecating, never customer-hostile.** The joke targets the archive, the projects, or the process — not the reader.
- **Archival vocabulary:** holdings, accession, finding aid, reading room, catalogued, digitized, item, collection, permanent link, OCR, metadata.
- **Never claim IA affiliation.** Every chrome/footer disclaimer stays. Do not use IA's wordmark or logo for the site brand; only the replica uses the real marks.
- **Keep the facts.** Project names, stars, users, dates, and links are real; jokes wrap them, never replace them.

Approved examples:

- "Some still compile. Most are preserved in their natural habitat: a repository nobody has opened since 2023."
- "The Hold ring is not a failure. It is a retirement home with excellent Wi-Fi."
- "Digitized at 300 dpi by a scanner that has seen things."
- "This item is available for reading. Whether it still runs is a separate collection."
- "We are not responsible for the content of external sites. We are barely responsible for the content of this one."

## 9. Motion

- Entrance-only fades with small (8–16px) rises, 0.4–0.6s, `once: true`.
- No parallax, tickers, marquees, hover bounce, or continuous loops.
- `prefers-reduced-motion` disables all transforms and leaves static content.
- Hover is an enhancement: every row is a real link and fully usable without it.

## 10. Accessibility & Performance

- Ink on paper (`#1a1a1a` on `#ffffff`) meets WCAG AA; metadata is `#5a5a56` on paper.
- Focus is a 2px current-color outline with 2px offset; inputs additionally turn their rule blue.
- The dark chrome has fixed contrast: `#d8d8d8` on `#222`.
- Images carry `alt`, thumbnails are lazy, icons are decorative (`aria-hidden`) or labelled buttons.
- Routes are code-split; the replica's icon font is local; no third-party UI kit is used for site chrome.
- Keep the existing storage keys, command palette, bookmarks, and tests intact when restyling.

## 11. Do's and Don'ts

**Do**

- Put records in white boxes on the paper canvas, separated by 1px rules.
- Use the mono stack for anything that acts as an identifier or a count.
- Keep navigation dark, content light, and links blue.
- Let a single dry note carry the page's humour.
- Reuse `CollectionHeader`, `Header`, `SiteFooter`, `.ia-collection`, and `.ia-note` across pages.

**Don't**

- Add serif headlines, sepia accents, paper grain, or "editorial" medallions to the site pages.
- Use shadows, rounded corners, glassmorphism, gradients, or floating action buttons.
- Uppercase every label or letter-space body text.
- Turn the jokes into the interface, or put more than one per page.
- Copy IA's wordmark or branding for the personal site.
- Import styles or assets from the external replica checkout.
