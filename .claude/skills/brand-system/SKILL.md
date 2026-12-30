---
name: brand-system
description: The Riddle Marketing brand system — colour/spacing tokens, the single-accent CTA rule, voice (Bulgarian, polite Вие/Ви), and layout conventions. Read before writing any copy, CSS, or component so the output matches the site exactly.
---

# Riddle Marketing brand system

The source of truth for tokens is `src/styles/global.css` `:root`. Always use the
CSS variables — never raw hex or arbitrary pixels. This file is the rationale and
the rules.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#fbfaf7` | the single neutral background |
| `--tint` | `#f0ece2` | the one soft tint — alternating sections |
| `--ink` | `#1e2b24` | dark green — all text + dark sections |
| `--ink-70` | `#3b463f` | muted ink on light (AA on `--bg`) |
| `--ink-55` | `#566058` | softest body ink still AA on `--bg` |
| `--on-ink` | `#f4f1ea` | text on dark ink |
| `--on-ink-mut` | `#b9b5a8` | muted text on dark ink (AA) |
| `--accent` | `#f5c21f` | **primary CTA only** |
| `--accent-press` | `#e7b212` | accent pressed state |
| `--accent-ink` | `#13211b` | text on the accent |

**The accent rule is the most important visual rule on the site:** the yellow
accent is reserved exclusively for the single primary call to action (the booking
button). Nothing else — no borders, icons, links, highlights, or secondary
buttons — may use it. This is what keeps the booking CTA the loudest element on
every page. Breaking it quietly degrades conversion.

Every text/background pair must pass **WCAG AA**. Use the pre-checked ink tiers
rather than inventing opacities.

## Spacing, layout, shape

- 8px scale: `--s-1` (4) … `--s-9` (128). Compose spacing from these only.
- Shared layout vars: `--pad` (fluid page gutter), `--maxw` (1200) /
  `--maxw-wide` (1320), `--section-y` (fluid vertical section rhythm).
- Radii `--r-sm` / `--r` / `--r-lg` / `--r-pill`; use the defined shadows.
- Sections alternate `--bg` and `--tint`; dark sections use `--ink` + `--on-ink`.
- `.container` wrapper + `data-reveal` scroll-reveal are the standing patterns.
- Fonts: Sofia Sans / Sofia Sans Condensed (self-hosted via `@fontsource`).

## Responsive

Mobile-first and fluid; the hero fills the viewport at phone and desktop widths.
Key breakpoints: mobile menu below **1180px**, fixed mobile call bar below
**760px**. Test at ~390px and ~1280px.

## Voice

- **Bulgarian** for everything user-facing.
- **Polite Вие/Ви**, always capitalised. Never informal ти. Applied site-wide on
  purpose — keep it uniform.
- **Benefit before mechanism.** Say what the client gets, then (briefly) how.
  "Показвате се точно когато клиентите Ви търсят" beats a feature list.
- Plain and concrete; no jargon walls. Tool names only with a plain-language
  reason they matter to the client.
- Say "бизнеси", not "местни бизнеси в България".
- One action per page — the booking call. Don't introduce competing CTAs.

## Drafts

Draft text uses `[ПОПЪЛНИ: …]` and `[ПОТВЪРДИ]` markers. The production build
(`scripts/check-placeholders.mjs`) fails if any survive into built HTML, so only
remove a marker once you have the real, confirmed content.
