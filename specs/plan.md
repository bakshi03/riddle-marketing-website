# Implementation plan — Riddle Marketing rebuild

Derived from `constitution.md`, `research.md`, `spec.md`. Spec Kit stage 3 (plan).
Branch: `rebuild/spec-driven`. Stack unchanged: Astro 5 static, Bulgarian, deploy
to `dist/`.

## Approach

Rebuild **structure and content from scratch**, with a **design refresh built on
the existing token system** (the dark-green ink + single yellow accent + Sofia
Sans system is already strict and AA-safe per `brand-system`; we keep the token
discipline and evolve layouts, rather than reinvent the palette for its own sake).
Everything user-facing is rewritten to obey the constitution — no metrics, no case
studies, agency voice, service-area, no prices.

Work in phases; each phase ends green (`npm run build`) and the destructive
cleanup is isolated so it's easy to review in git.

## Technical decisions

- **Keep** the proven infra: `Base.astro` SEO shell, `astro:assets` images,
  `src/lib/site.ts` constants, `ConsentBanner`, `Header`/`Footer` (restructured),
  `Faq`, `CtaButton`, `Booking`, `HowWeWork`, `PromiseBlock`, `ClientsMarquee`
  (tools strip — not client logos).
- **Drop** (per constitution): `src/content/cases/*`, the `cases` collection in
  `content.config.ts`, `src/lib/cases.ts`, `src/data/projects.ts`,
  `ResultsCompare`, `SelectedProjects`, `ProjectCard`, both `/proekti/` pages.
  Add redirects for the removed `/proekti/*` URLs.
- **Scrub** invented facts: price constants + price FAQ lines in `src/data/faq.ts`;
  client logo wall + client photo in `za-nas.astro`; client imagery in
  `uslugi/index.astro`.
- **Service pages**: one shared `ServicePage` skeleton (reworked) — its old
  "Истински пример" client block replaced by a metric-free "Какво точно правим"
  specificity block. Degrade-gracefully already done (no `[ПОПЪЛНИ]` shipped).
- **Routing**: keep existing BG slugs; add `/kak-rabotim/` (How We Work) and a
  `404`. Nav: `Услуги · Как работим · За нас · Контакт` + persistent
  "Запазете разговор".
- **Schema**: homepage `LocalBusiness` with `areaServed` (no postal address) +
  per-page `Service` schema + `FAQPage` + `BreadcrumbList`. No Review/Aggregate.
- **GDPR**: `ConsentBanner` + consent checkbox & privacy link on the booking/lead
  form; analytics consent mode. Form stays hidden until `FORM_ENDPOINT` is set.
- **Accessibility**: AA contrast (tokens enforce), keyboard nav, alt text, visible
  focus, tap targets ≥44px.
- **Performance**: static, lazy images, minimal JS (keep current inline-script
  style), good LCP/CLS.
- **Internal tracking** (allowed — not displayed): `dataLayer` events already
  exist (`click_phone`, `click_viber`, `click_whatsapp`, `click_booking`); add a
  booking-confirmation event. Dogfoods the measurement service.

## Phasing

1. **Foundation & cleanup** — drop case-study content, scrub invented facts,
   restructure Header/Footer nav, record service-area in site config, add 404 +
   `/proekti/*` redirects. Build stays green.
2. **Home** — rebuild per spec (hero → trust band → services → how-we-work preview
   → closing CTA). Agency voice, no founder.
3. **Services hub + 5 service pages** — lean hub; shared skeleton with the
   metric-free "Какво точно правим" block, за кого е/не е, как работим, FAQ, CTA.
4. **How We Work + About (agency voice) + Contact** — process transparency, risk
   reversal, service-area contact, consent-compliant form.
5. **SEO, schema, GDPR, a11y, redirects, 404** — finalize technical layer.
6. **QA & launch** — qa-tester full browser pass (mobile+desktop), build green,
   then merge `rebuild/spec-driven`.

## Definition of done (per `constitution.md` Principle 6)

Build green, no `[ПОПЪЛНИ]` in prod, qa-tester verified in a real browser at
mobile + desktop, every page obeys the four resolved decisions and the brand/voice
rules, contact/booking from `site.ts`.
