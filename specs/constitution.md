# Project constitution — Riddle Marketing site rebuild

Spec-driven rebuild (Spec Kit method: constitution → spec → plan → tasks → build).
These are the non-negotiable principles every spec, agent, and commit must obey.
When a later document conflicts with this one, this one wins.

## Why we are rebuilding

The previous site accumulated clutter and copy that was partly invented
(hallucinated) because the source information was messy. We are restarting
structure, content, and design from scratch (old version preserved in git
history). The new site must be lean, honest, and conversion-focused.

## Principle 1 — Truth only. No invented facts. (HARD)

- **No specific numbers / metrics.** No "35 calls a month", no "+120% revenue",
  no client counts, no percentages — unless the owner explicitly supplies and
  confirms them in writing. By current decision, we use none.
- **No case studies.** By current decision the case-study content is dropped
  entirely. Do not reference scaff-rent / hairsupply28 / 21cutz / djidji-stil
  results as proof.
- **No invented client names, testimonials, awards, or partner claims.**
- Trust is built WITHOUT metrics: clarity of offer, transparency of process,
  plain honest language, professional design, specificity about what we do and
  don't do, and clear next steps. (This is exactly what the research phase must
  find patterns for.)
- Anything a writer is tempted to assert but cannot ground → use the existing
  `[ПОПЪЛНИ: …]` marker so it is visible and the build blocks on it, never a
  confident-sounding guess.

## Principle 2 — One goal per page

The site's single job: explain our services clearly and drive a **booked call**
(cal.com link in `src/lib/site.ts`). Every page has one primary action. Phone /
Viber are secondary and never compete visually.

## Principle 3 — Less, but sharper

Cut clutter. A visitor skimming only the headings must understand the whole
argument. Short sentences, generous whitespace, no jargon walls. Removing a weak
section is a win, not a loss.

## Principle 4 — Brand & voice discipline

- Bulgarian, polite capitalised **Вие/Ви** everywhere.
- The yellow `--accent` is for the **primary CTA only** — nothing else.
- Use the design-token system; AA contrast minimum. (Full reference:
  `.claude/skills/brand-system`.) A visual redesign may change tokens, but it
  must re-establish an equally strict single-accent, AA-safe system.

## Principle 5 — Evidence-based decisions

Structure, section order, and messaging patterns come from the research phase
(`specs/research.md`) — benchmarked against successful US marketing-agency sites,
conversion/landing best practices, and Local SEO/Google guidance — adapted to a
Bulgarian audience and to Principle 1 (no metrics/case studies). Every major
structural choice in the spec cites a research finding.

## Principle 6 — Verify before ship

Nothing ships without the qa-tester confirming it in a real browser at mobile +
desktop widths, with a green `npm run build`. (Harness workflow in `CLAUDE.md`.)

## Resolved owner decisions (2026-12-31) — BINDING

These answer the spec's load-bearing open questions. Build agents must obey them.

1. **No prices on the site.** No "от X лв.", no numbers. Each service explains
   plainly *how* pricing is formed / that it's discussed on the free call. Remove
   the price constants and price-dependent FAQ lines in `src/data/faq.ts`.
2. **Service-area, no physical address.** Consistent with the privacy policy's
   no-address decision: state "работим в цяла България / онлайн" (service area),
   not a street address. LocalBusiness schema uses `areaServed`, not a postal
   address. Still show the clickable phone + email.
3. **Agency voice, no named person.** No founder/team section, no personal name or
   photo anywhere. Write in Riddle's agency voice. (The research's "founder
   presence" trust lever is intentionally NOT used; lean harder on the other
   levers — specificity of process, transparency, risk reversal, flawless site.)
4. **No city pages.** Service-area only; geography lives in schema `areaServed`.
   Do not create per-city pages.

## The real business (ground truth)

- Riddle Marketing — a Bulgarian digital marketing agency.
- Services: websites & landing pages; Google Business Profile; Google Ads;
  Facebook/Instagram (Meta) ads; tracking & measurement (GA4 / GTM / dashboards).
- Services are taken individually, no forced packages.
- Contact/booking facts live ONLY in `src/lib/site.ts`.
- Audience: Bulgarian business owners, often non-technical, local/service and
  e-commerce businesses.
