# Tasks — Riddle Marketing rebuild

Spec Kit stage 4. Ordered work items. [ ] todo · [x] done. Each phase ends green.

## Phase 1 — Foundation & cleanup  ✅ DONE
- [x] 1.1 Delete case-study content (cases/*, collection, lib/cases.ts, data/projects.ts).
- [x] 1.2 Delete ResultsCompare / SelectedProjects / ProjectCard + usages.
- [x] 1.3 Delete /proekti/ pages.
- [x] 1.4 faq.ts: drop price constants + client number; price answers metric-free.
- [x] 1.5 Strip client logos/photos from za-nas + uslugi/index (keep tool logos).
- [x] 1.6 Header nav → Услуги · Как работим · За нас · Контакт + booking button.
- [x] 1.7 Footer CTA band + columns + service-area block (no address); GBP gated.
- [x] 1.8 404 page + redirects for /proekti + old case slugs.
- [x] 1.9 Build green.

## Phase 2 — Home  ✅ DONE
- [x] 2.1–2.7 Hero (outcome headline, no numbers) → trust band → 5 service cards →
  how-we-work preview → closing CTA. Agency voice. Hero dashboard later stripped of
  all fabricated metrics (qa finding).

## Phase 3 — Services hub + 5 service pages  ✅ DONE
- [x] 3.1 ServicePage.astro reworked: client-example block → metric-free skeleton.
- [x] 3.2 Lean /uslugi/ hub.
- [x] 3.3–3.7 All 5 service pages rewritten, one named reader each, no prices/numbers.
- [x] 3.8 Build green.

## Phase 4 — How We Work + About + Contact  ✅ DONE
- [x] 4.1 New /kak-rabotim/ (full process, client inputs, honest timing, risk reversal).
- [x] 4.2 /za-nas/ agency voice, no named person.
- [x] 4.3 /kontakt/ service-area (no address), consent-ready form gated on endpoint.
- [x] 4.4 Build green (13 pages).

## Phase 5 — SEO / schema / GDPR / a11y / technical  ✅ DONE
- [x] 5.1 Unique BG titles + meta descriptions on all 11 indexable pages.
- [x] 5.2 LocalBusiness(areaServed, no address) + Service + FAQPage + BreadcrumbList;
  no Review/Aggregate.
- [x] 5.3 Consent Mode v2 (deny before load); form consent checkbox; removed a
  hardcoded live GA4 id that shipped tracking with no env vars.
- [x] 5.4 a11y pass: tap targets, focus-visible, aria, alt, lang=bg, one h1/page.
- [x] 5.5 sitemap/robots verified; canonical on riddle-marketing.com (owner confirm).
- [x] 5.6 Funnel dataLayer events + booking_confirmed, consent-gated.
- [x] 5.7 Build green.

## Phase 6 — QA & launch  ✅ QA PASS (awaiting owner go-ahead to merge)
- [x] 6.1 qa-tester full browser pass: all 11 pages, mobile + desktop — PASS
  (0 console errors, 0 overflow, 0 constitution violations, accent CTA-only,
  Вие/Ви, AA contrast, links OK, cookie banner correctly absent, 404 OK).
- [x] 6.2 Findings fixed + re-verified (accent border on prosledyavane → --ink;
  client reference removed from gated dashboard caption).
- [ ] 6.3 Merge rebuild/spec-driven → main; push. (PENDING owner confirmation.)

## Owner-input still needed (tracked via hide-until-set, never invented)
- Team cal.com booking link (BOOKING_URL still has a personal name).
- Lead-form endpoint (FORM_ENDPOINT) — form hidden until set.
- WhatsApp / Messenger links (optional, recommended for this audience).
- Riddle's own Google Business Profile URL (footer GBP_URL, hidden until set).
- Production domain confirm: riddle-marketing.com vs riddle-digital.com.
- Old-site URL list beyond /proekti/*, for the redirect map.

## Polish backlog (non-blocking, from QA)
- Hero dashboard micro-labels ("Примерно"/"Тенденция", 9px) are low-contrast —
  bump opacity if desired. Purely decorative illustration.
