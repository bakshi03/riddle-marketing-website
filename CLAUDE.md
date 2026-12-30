# Riddle Marketing — agentic development harness

This repo is the marketing website of **Riddle Marketing** (`riddle-digital.com` /
`riddle-marketing.com`), a digital agency. The site's job is to **explain our
services to potential clients and turn visitors into booked calls.** Everything
here optimises for that one outcome.

Development in this repo is **fully agentic**: most work is delegated to the
specialist subagents in `.claude/agents/`, each owning one discipline. The
reusable *methods* those agents follow live as skills in `.claude/skills/`.

## Stack

- **Astro 5** static site, output to `dist/`. No client framework.
- Language: **Bulgarian** (everything user-facing).
- `npm run dev` — local server · `npm run build` — prod build (runs the
  placeholder check) · `npm run preview` — preview the build.
- Deploy: static `dist/` → Netlify / Cloudflare Pages.

## Layout

- `src/pages/` — published pages (`/`, `/uslugi/`, `/proekti/`, `/za-nas/`,
  `/kontakt/`, plus `/blagodarim/`, `/poveritelnost/`).
- `src/components/` — reusable `.astro` components.
- `src/layouts/Base.astro` — SEO (title, description, OG, JSON-LD LocalBusiness),
  fonts, tracking.
- `src/lib/site.ts` — contact + booking constants. **Reference these, never
  hardcode** phone / Viber / booking / email.
- `src/content/cases/` — case studies (Markdown). Drafts are not built in prod.
- `design/*.dc.html` — original design sources the site was recreated from.
- `scripts/check-placeholders.mjs` — build fails if `[ПОПЪЛНИ: …]` or `[ПОТВЪРДИ]`
  markers survive into built HTML.

## Non-negotiable conventions

**Brand system** (full reference: `.claude/skills/brand-system`). Tokens live in
`src/styles/global.css` `:root` — always use the variables, never raw values.

- One neutral background `--bg`, one tint `--tint` for alternating sections.
- One dark ink `--ink` (dark green `#1e2b24`) for text and dark sections.
- **The yellow `--accent` (`#f5c21f`) is reserved for the primary CTA only.**
  Nothing else on the page may use it, so the booking button stays the loudest.
- 8px spacing scale (`--s-1`…`--s-9`), shared `--pad` / `--maxw` / `--section-y`.
- Text must pass WCAG AA on its background (use the `--ink-70` / `--ink-55` / etc.
  tiers, which are pre-checked).

**Voice** (full reference: `.claude/skills/brand-system`).

- Polite address **Вие/Ви**, capitalised, site-wide. Never informal ти/ти.
- Plain, concrete, client-first. Lead with the client's outcome, not our craft.
- No jargon dumped on the visitor; name the benefit first.

## The agentic workflow

For any non-trivial change, orchestrate the specialists rather than doing it all
inline. Typical flow for a new or reworked page:

1. **conversion-strategist** — decide the page's goal, structure, and the single
   next action it drives.
2. **copywriter** — Bulgarian copy in the Riddle voice (Вие/Ви).
3. **web-designer** — layout and visual design within the brand system.
4. **astro-engineer** — implement as Astro components, wire tracking/SEO.
5. **seo-specialist** — metadata, structured data, internal links.
6. **qa-tester** — build, link, accessibility, and responsive checks before any
   commit. **Nothing ships un-tested.**

Run independent specialists in parallel; serialise where one depends on another.
Each agent's full brief is in its file under `.claude/agents/`.

## Definition of done

- `npm run build` passes (no placeholder markers, no broken references).
- qa-tester has verified the change in a real browser at mobile + desktop widths.
- Brand + voice conventions above hold.
- Contact/booking data comes from `src/lib/site.ts`.
