# Tasks — Riddle Marketing rebuild

Spec Kit stage 4. Ordered, checkable work items. Status: [ ] todo · [~] doing ·
[x] done. Each phase ends with a green `npm run build`.

## Phase 1 — Foundation & cleanup  ✅ DONE (build green, 12 pages)
- [x] 1.1 Delete case-study content: `src/content/cases/*`, `cases` collection in
  `src/content.config.ts`, `src/lib/cases.ts`, `src/data/projects.ts`.
- [x] 1.2 Delete components: `ResultsCompare.astro`, `SelectedProjects.astro`,
  `ProjectCard.astro`; remove their usages.
- [x] 1.3 Delete pages: `src/pages/proekti/index.astro`,
  `src/pages/proekti/[slug].astro`.
- [x] 1.4 Scrub invented facts in `src/data/faq.ts` (price constants + price lines
  removed; price answers rewritten metric-free; `INVOICE_ANSWER` stays hide-until-set).
- [x] 1.5 Remove client logo wall + client photo from `src/pages/za-nas.astro`;
  remove client imagery from `src/pages/uslugi/index.astro`.
- [x] 1.6 Header: nav → `Услуги · Как работим · За нас · Контакт` + persistent
  "Запазете разговор"; `Проекти` dropped.
- [x] 1.7 Footer: CTA band → service + legal columns → service-area block
  (no address), GBP link hidden until `GBP_URL` set (no marker shipped).
- [x] 1.8 Added `src/pages/404.astro`; redirects for `/proekti` + 4 old case slugs
  (Astro static needs literal sources, not a wildcard).
- [x] 1.9 `npm run build` green.

## Phase 2 — Home  ✅ DONE (build green)
- [x] 2.1 Hero: outcome headline, audience-named subheadline, one CTA, dashboard
  visual, metric-free trust line.
- [x] 2.2 Trust band: who we help + tools (ClientsMarquee) + "one system" +
  no-lock-in promise. No numbers.
- [x] 2.3 Services summary cards (5), each → its page.
- [x] 2.4 How-we-work preview (4 steps; timeline honestly deferred to the call
  rather than inventing ranges).
- [x] 2.5 Closing CTA band (+ "отговаряме до 1 работен ден").
- [x] 2.6 Agency voice, no founder — confirmed none.
- [x] 2.7 `npm run build` green.

## Phase 3 — Services hub + 5 service pages
- [ ] 3.1 Rework `ServicePage.astro`: replace client-example block with metric-free
  "Какво точно правим" specificity block; keep graceful degradation.
- [ ] 3.2 Lean `/uslugi/` hub: routing to the five, no client imagery.
- [ ] 3.3–3.7 Rewrite each service page on the skeleton (hero → problem/PAS →
  "Ето какво получавате" → за кого е/не е → как работим → FAQ → CTA), one named
  reader each, NO prices, NO numbers: `sait`, `google-biznes-profil`,
  `reklami-google`, `reklami-facebook-instagram`, `prosledyavane`
  (measurement framed as clarity/control, not reported results).
- [ ] 3.8 `npm run build` green.

## Phase 4 — How We Work + About + Contact
- [ ] 4.1 New `/kak-rabotim/`: full process, what client provides per step, time
  ranges, what's included/not, risk reversal.
- [ ] 4.2 Rewrite `/za-nas/` in agency voice (no person): who we help, how we work,
  honest "when you don't need us", tools.
- [ ] 4.3 `/kontakt/`: phone/email/Viber (+ WhatsApp/Messenger if provided),
  service-area statement, consent-compliant lead form (hidden until endpoint set).
- [ ] 4.4 `npm run build` green.

## Phase 5 — SEO / schema / GDPR / a11y / technical
- [ ] 5.1 Per-page titles + meta descriptions (BG, benefit-first, ≤60 / ~155).
- [ ] 5.2 Schema: `LocalBusiness` (areaServed, no address) + per-page `Service` +
  `FAQPage` + `BreadcrumbList`. No Review/AggregateRating.
- [ ] 5.3 GDPR: ConsentBanner + form consent checkbox + privacy link + consent mode.
- [ ] 5.4 Accessibility pass: contrast, focus states, alt text, tap targets, labels.
- [ ] 5.5 Confirm sitemap/robots correct; canonicals to prod domain (reconcile
  riddle-digital.com vs riddle-marketing.com).
- [ ] 5.6 Booking confirmation `dataLayer` event.
- [ ] 5.7 `npm run build` green.

## Phase 6 — QA & launch
- [ ] 6.1 qa-tester full browser pass: all pages, mobile (~390px) + desktop
  (~1280px), console clean, single-accent CTA, Вие/Ви, AA contrast, CTAs → site.ts.
- [ ] 6.2 Fix findings; re-verify.
- [ ] 6.3 Merge `rebuild/spec-driven` → main; push.

## Owner-input still needed (tracked as [ПОПЪЛНИ], never invented)
- Team cal.com booking link (`BOOKING_URL` has a personal name).
- Lead-form endpoint (`FORM_ENDPOINT`) — form hidden until set.
- WhatsApp / Messenger links (optional, recommended for this audience).
- Riddle's own Google Business Profile URL (footer).
- Any service FAQ answers that need a real operational detail.
- Old-site URL list beyond `/proekti/*`, for the redirect map.
