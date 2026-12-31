# Tasks â Riddle Marketing rebuild

Spec Kit stage 4. Ordered, checkable work items. Status: [ ] todo Â· [~] doing Â·
[x] done. Each phase ends with a green `npm run build`.

## Phase 1 â Foundation & cleanup  â DONE (build green, 12 pages)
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
- [x] 1.6 Header: nav â `Ð£ÑÐ»ÑÐ³Ð¸ Â· ÐÐ°Ðº ÑÐ°Ð±Ð¾ÑÐ¸Ð¼ Â· ÐÐ° Ð½Ð°Ñ Â· ÐÐ¾Ð½ÑÐ°ÐºÑ` + persistent
  "ÐÐ°Ð¿Ð°Ð·ÐµÑÐµ ÑÐ°Ð·Ð³Ð¾Ð²Ð¾Ñ"; `ÐÑÐ¾ÐµÐºÑÐ¸` dropped.
- [x] 1.7 Footer: CTA band â service + legal columns â service-area block
  (no address), GBP link hidden until `GBP_URL` set (no marker shipped).
- [x] 1.8 Added `src/pages/404.astro`; redirects for `/proekti` + 4 old case slugs
  (Astro static needs literal sources, not a wildcard).
- [x] 1.9 `npm run build` green.

## Phase 2 â Home  â DONE (build green)
- [x] 2.1 Hero: outcome headline, audience-named subheadline, one CTA, dashboard
  visual, metric-free trust line.
- [x] 2.2 Trust band: who we help + tools (ClientsMarquee) + "one system" +
  no-lock-in promise. No numbers.
- [x] 2.3 Services summary cards (5), each â its page.
- [x] 2.4 How-we-work preview (4 steps; timeline honestly deferred to the call
  rather than inventing ranges).
- [x] 2.5 Closing CTA band (+ "Ð¾ÑÐ³Ð¾Ð²Ð°ÑÑÐ¼Ðµ Ð´Ð¾ 1 ÑÐ°Ð±Ð¾ÑÐµÐ½ Ð´ÐµÐ½").
- [x] 2.6 Agency voice, no founder â confirmed none.
- [x] 2.7 `npm run build` green.

## Phase 3 â Services hub + 5 service pages  â DONE (build green)
- [x] 3.1 Reworked `ServicePage.astro`: client-example block â metric-free
  "ÐÐ°ÐºÐ²Ð¾ ÑÐ¾ÑÐ½Ð¾ Ð¿ÑÐ°Ð²Ð¸Ð¼"; new props (problem/whatWeDo/forWhom/notForWhom); graceful
  degradation on all optional sections.
- [x] 3.2 Lean `/uslugi/` hub: 5 cards â spokes, qualify-out-loud touch, no imagery.
- [x] 3.3â3.7 All 5 service pages rewritten on the skeleton, one named reader each,
  NO prices/numbers; measurement framed as clarity/control. (Fixed a stray ASCII
  quote in reklami-google that broke the build.)
- [x] 3.8 `npm run build` green (12 pages).

## Phase 4 â How We Work + About + Contact
- [ ] 4.1 New `/kak-rabotim/`: full process, what client provides per step, time
  ranges, what's included/not, risk reversal.
- [ ] 4.2 Rewrite `/za-nas/` in agency voice (no person): who we help, how we work,
  honest "when you don't need us", tools.
- [ ] 4.3 `/kontakt/`: phone/email/Viber (+ WhatsApp/Messenger if provided),
  service-area statement, consent-compliant lead form (hidden until endpoint set).
- [ ] 4.4 `npm run build` green.

## Phase 5 â SEO / schema / GDPR / a11y / technical  ✅ DONE (build green)
- [x] 5.1 Unique BG titles + meta descriptions on all 11 indexable pages.
- [x] 5.2 LocalBusiness(areaServed, no address) + Service + FAQPage + BreadcrumbList; no Review/Aggregate.
- [x] 5.3 Consent Mode v2 (deny before load); form consent checkbox; removed hardcoded live GA4 id.
- [x] 5.4 a11y pass: tap targets, focus, aria, alt, lang=bg, one h1/page.
- [x] 5.5 sitemap/robots verified; canonical standardized on riddle-marketing.com (owner to confirm).
- [x] 5.6 Funnel dataLayer events + booking_confirmed verified, consent-gated.
- [x] 5.7 npm run build green.

## Phase 6 â QA & launch
- [ ] 6.1 qa-tester full browser pass: all pages, mobile (~390px) + desktop
  (~1280px), console clean, single-accent CTA, ÐÐ¸Ðµ/ÐÐ¸, AA contrast, CTAs â site.ts.
- [ ] 6.2 Fix findings; re-verify.
- [ ] 6.3 Merge `rebuild/spec-driven` â main; push.

## Owner-input still needed (tracked as [ÐÐÐÐªÐÐÐ], never invented)
- Team cal.com booking link (`BOOKING_URL` has a personal name).
- Lead-form endpoint (`FORM_ENDPOINT`) â form hidden until set.
- WhatsApp / Messenger links (optional, recommended for this audience).
- Riddle's own Google Business Profile URL (footer).
- Any service FAQ answers that need a real operational detail.
- Old-site URL list beyond `/proekti/*`, for the redirect map.
