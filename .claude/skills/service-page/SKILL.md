---
name: service-page
description: The repeatable method for building a professional page or section that explains a Riddle Marketing service to potential clients and drives a booked call. Use when creating or reworking a service/landing page, a services overview, or any section whose job is to sell a service clearly. Covers structure, proof, and the conversion path.
---

# Building a professional service-explanation page

Goal of every such page: a potential client who has never heard of us understands
**what the service does for their business** and takes **one** next step — booking
a free call (`BOOKING_URL` in `src/lib/site.ts`). Pair this with the
`brand-system` skill for tokens and voice.

## The structure

Build sections in this order. Each section has one job; cut anything that doesn't
serve the goal.

1. **Hook (hero)** — the client's desired outcome in their words, not our service
   name. One headline, one supporting line, the primary CTA. Fills the viewport.
2. **The problem** — name the situation the client feels ("clients can't find you
   on Google", "the site looks fine but no one calls"). Earns their attention.
3. **The outcome** — what changes after we do this. Concrete and measurable where
   possible ("показвате се когато Ви търсят", "виждате откъде идва всеки клиент").
4. **How it works** — the mechanism, briefly and in plain Bulgarian. 3–5 steps or
   points. Benefit first, tool name second. This is where jargon is most tempting
   — resist it.
5. **Proof** — real metrics, client logos, and a relevant case study from
   `src/content/cases/`. Never invent numbers; only claims the cases support.
6. **Objection handling / FAQ** — the two or three real hesitations (price,
   commitment, "will it work for my business"). Reuse the `Faq` component.
7. **Next step (CTA)** — restate the outcome and the single action: book the call.
   This is the only place the yellow accent appears.

A services *overview* (like `Services.astro`) is the compressed form: one line per
service, each leading with the client benefit, linking through to depth. Keep it
high-level — no per-client detail.

## Rules that make it professional

- **One primary action per page.** Phone/Viber are secondary and must not use the
  accent. No competing CTAs.
- **Benefit before mechanism** in every heading and lead sentence.
- **Proof beats adjectives.** Replace "професионални" / "експертни" with a number,
  a logo, or a case link.
- **Scannable.** Short paragraphs, clear subheads, generous whitespace on the 8px
  scale. A visitor skimming headings alone should get the whole argument.
- **Truthful.** Every claim traces to a real case study or fact.
- **Vие/Ви**, capitalised, throughout.

## Implementation notes

- Compose from existing components (`ServicePage`, `Services`, `Faq`,
  `FinalCta`, `Booking`, `SelectedProjects`, `ResultsCompare`, `CtaButton`,
  `ProjectCard`) before building new ones.
- Images through `astro:assets`; contact/booking from `src/lib/site.ts`.
- Wire the booking/phone CTAs to their `dataLayer` events
  (`click_booking`, `click_phone`, …) like the existing components.
- Give the page unique SEO metadata in `src/layouts/Base.astro` usage
  (coordinate with the seo-specialist).

## Done when

`npm run build` is green (no placeholder markers), and the qa-tester confirms in a
real browser at mobile + desktop widths that the structure reads top-to-bottom,
the single accent CTA is unmistakable, and the voice/brand rules hold.

## How the agents collaborate on this

conversion-strategist (outline) → copywriter (Bulgarian copy) + web-designer
(layout) → astro-engineer (implement + build) → seo-specialist (metadata) →
qa-tester (verify). Run copy and design in parallel off the shared outline.
