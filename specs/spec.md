# Site specification — Riddle Marketing rebuild

Spec-driven rebuild, stage 2 of 5 (constitution → **spec** → plan → tasks → build).
This document defines **structure and decisions only**. It does not write final
copy (copywriter's job) or final design/code (web-designer / astro-engineer).

Authority order (from the constitution): **constitution > this spec > later docs.**
Every major structural choice below cites a finding in `specs/research.md` by
section name. Hard rules inherited from `specs/constitution.md`: full restart;
**no metrics/numbers**; **no case studies / testimonials / client logos**; polite
capitalised **Вие/Ви**; **one goal per page** (a booked call); less-but-sharper;
trust via clarity, process, founder, and a flawless site.

Ground-truth facts (contact, booking, tools) live only in `src/lib/site.ts` and
`src/lib/analytics.ts` — never hardcode them. Visual/voice system is owned by the
`brand-system` skill (single yellow accent = booking CTA only; AA contrast; Sofia
Sans; 8px scale; alternating `--bg`/`--tint`, dark `--ink` sections). This spec
assumes that system and does not restate it.

---

## 1. Site map

Cites: research.md → *Site structure & page map*, *Navigation & footer*.

Nine indexable pages, hub-and-spoke. A **page per service** (not one combined
page) because dedicated service pages are a well-established local-ranking and
conversion lever and five distinct offers read as focus (*Executive summary* #1;
*Site structure → Why a page per service*).

| # | Page | Route (BG slug, kept from existing) | Single purpose | Primary CTA |
|---|------|------|----------------|-------------|
| 1 | Home | `/` | Make a skimming owner understand the whole offer and book | Booked call |
| 2 | Services hub | `/uslugi/` | Route each visitor to the one service they need | Booked call (service cards are secondary nav, not CTAs) |
| 3 | Websites & landing | `/uslugi/sait/` | Sell the website/landing service | Booked call |
| 4 | Google Business Profile | `/uslugi/google-biznes-profil/` | Sell the GBP service | Booked call |
| 5 | Google Ads | `/uslugi/reklami-google/` | Sell the Google Ads service | Booked call |
| 6 | Facebook/Instagram ads | `/uslugi/reklami-facebook-instagram/` | Sell the Meta ads service | Booked call |
| 7 | Tracking & measurement | `/uslugi/prosledyavane/` | Sell GA4/GTM/dashboards as *clarity*, not numbers | Booked call |
| 8 | How We Work | `/kak-rabotim/` *(new route)* | Remove process/time/lock-in fear | Booked call |
| 9 | About (founder-led) | `/za-nas/` | Put a real, named human behind the work | Booked call |
| 10 | Contact | `/kontakt/` | Convert intent into a booked call (or a fallback contact) | Booked call |

Support / non-nav pages (kept): `/poveritelnost/` (privacy, footer link),
`/blagodarim/` (booking thank-you, `noindex`, excluded from sitemap), plus a new
**404** page (see §6, gap 7). **Dropped:** `/proekti/` and `/proekti/[slug]/`
(see §4).

### Top navigation (≤ 5–7 items + one persistent booking button)

Short top nav keeps scanning easy (*Navigation & footer*: usability guideline,
not data — the ~7-item ceiling). Exactly four text links plus one persistent
primary CTA:

```
Услуги   Как работим   За нас   Контакт        [ Запазете разговор ]
```

- Drop **„Проекти"** from the nav entirely (its destination is being removed).
- Add **„Как работим"** — process transparency is a headline trust engine
  (*Building trust without metrics* #3), so it earns a nav slot.
- The persistent button is the site's single primary CTA; it is the only yellow
  accent element (brand rule). Label and microcopy per `CtaButton.astro`
  ("Запазете безплатен разговор").
- **Mobile:** hamburger → full-screen menu with Начало + the four links + phone
  + block CTA (already built in `Header.astro`), plus the fixed bottom mobile
  bar (phone / Viber / book) from `Footer.astro`. This satisfies *Conversion
  rules → mobile-first* and the clickable-phone requirement (*Adaptations for the
  Bulgarian audience*).

### Footer (consistent NAP)

Cites: *Navigation & footer* (CTA-led band → link columns → NAP) and *Building
trust without metrics* #7 (real-organization signals).

1. **CTA band on top** (`FinalCta`): heading + the booking button + the "what
   happens in 30 min" reassurance (`CallSteps`). On Home and Contact this band is
   suppressed (`<Footer cta={false} />`) because they place booking themselves.
2. **Link columns:** brand blurb · the **five services** (currently the footer
   lists `/proekti/` — replace that column with the five service routes +
   „Как работим") · company/legal (За нас, Контакт, Политика за поверителност).
3. **NAP block, identical to Contact page and to Riddle's own Google Business
   Profile:** business name, clickable phone (`PHONE_DISPLAY`/`PHONE_HREF`),
   email (`EMAIL`), Viber, and a link to Riddle's own GBP so the live profile
   doubles as a working demo of the GBP service (*Adaptations* → "practise what
   it sells"). Address line: **[ПОПЪЛНИ: публичен адрес или зона на обслужване]**
   — see §5. Consistent NAP is the metric-free E-E-A-T signal (*Local SEO →
   E-E-A-T the metric-free way*).
4. Meta row: © line, domain, privacy link, "Настройки за бисквитки" button
   (already wired to `ConsentBanner`). Newsletter signup: **not** included by
   default (*Navigation & footer*: "optional, not default").

---

## 2. Per-page section order

Every section lists: **job** · **the one message** · **the belief it builds** ·
**how it supports the booking CTA**. The booked call is the only conversion on
every page (constitution Principle 2; *Conversion rules* → one primary CTA,
repeated 2–3×).

### 2.1 Home — `/`

Cites: *Homepage anatomy (section by section)*. A short scannable sequence; each
section answers one buyer question (*Does this fit us? Can we trust it? What's it
like to work with you? What next?*). Heading-only skim must convey the whole
argument (constitution Principle 3).

1. **Hero** — *Job:* state the outcome and offer one action. *Message:* an
   outcome-minus-pain headline in plain Bulgarian + a subheadline that names the
   actual services and that they form **one system**. *Belief:* "these people
   solve my problem and I get what to do next." *CTA:* primary booking button +
   quiet phone link; realistic dashboard visual (`HeroDashboard`), not stock.
   Rules: name the **audience**, not a town ("за бизнеси…"); **banned**
   social-proof and specific-number headlines (*Homepage anatomy #1*).
2. **Trust band** *(replaces the usual logo/stats/testimonial row)* — *Job:* who
   you help + the exact tools you operate (Google Ads, GBP, Meta, GA4) + a
   one-line "one system" statement + a no-lock-in / transparency promise.
   *Message:* "we run the real platforms, honestly, with no lock-in." *Belief:*
   competence + safety without numbers. *CTA:* lowers risk so the hero CTA feels
   safe. Built from `ClientsMarquee` (tools strip — platforms, **not** client
   logos) + a short promise line (*Homepage anatomy #2*; *Building trust* #1,#5).
3. **Services summary** — *Job:* show the five offers as short cards, each
   linking to its page, led by the strongest offer. *Message:* "you take only
   what you need." *Belief:* focus / no forced packages. *CTA:* routes intent to
   the right spoke; cards are navigation, the page CTA stays the booking button
   (`Services` component) (*Homepage anatomy #3*; *Conversion rules*).
4. **How We Work preview** — *Job:* answer the two unspoken fears, "how much of
   MY time?" and "how fast?", in 3–4 steps with timelines as **ranges**.
   *Message:* "simple, led by us, predictable." *Belief:* low effort / low risk.
   *CTA:* links to `/kak-rabotim/`; booking feels like a small next step
   (`HowWeWork` component) (*Homepage anatomy #4*).
5. **Founder / human note** — *Job:* a real name + face near the CTA and the
   honest reason Riddle does this. *Message:* "here is the person you'll talk
   to." *Belief:* this is a real, accountable human — the metric-free substitute
   for "trusted by X clients." *CTA:* face beside the booking button raises
   intent (*Homepage anatomy #5*; *Building trust* #2). **New component.**
6. **Closing CTA band** — *Job:* repeat the one action with reassurance.
   *Message:* "free, 30 min, we reply within one working day." *Belief:*
   no-risk. *CTA:* the inline cal.com embed (`FinalCta` + `Booking`)
   (*Homepage anatomy #6*; *Conversion rules*).

> **Dropped from current Home:** `ResultsCompare` (see §4). Its metric-free
> "таблo на живо vs месечен PDF" wording is salvaged into the tracking service
> page, not shown as home-page proof.

### 2.2 Services hub — `/uslugi/`

Cites: *Site structure → Hub + spokes*. **Decision:** convert today's long
combined `/uslugi/` page into a lean **hub** — it must *route*, not re-explain
each service in full (that detail now lives on the five spokes).

1. **Intro** — *Job:* one line of positioning + "take only what you need."
   *Belief:* focus, no forced packages (constitution ground truth).
2. **Five service cards** — *Job:* one card per service: plain-language name,
   one outcome line, link to the page. Led by the strongest offer. *Belief:*
   breadth with clarity. *CTA:* cards link down; the page's one CTA is the
   booking button. Each spoke links back up and to 2–4 genuinely related
   siblings via descriptive in-body anchor text, kept out of the CTA slot
   (*Site structure → Hub + spokes*).
3. **"Кога ще Ви кажем да не харчите"** — *Job:* qualify out loud at the hub
   level; genuine "start cheaper / you don't need this yet" advice. *Belief:*
   advisor, not salesperson (*Building trust* #4). Reuse the existing `#ne`
   section idea, metric-free.
4. **FinalCta band** (shared footer CTA).

### 2.3 Service pages — one shared skeleton

Cites: *Service pages — one repeatable skeleton*. The standard service-page
spine with the two **proof-dependent blocks removed**. One `ServicePage.astro`
skeleton, per-service content injected. Write each page for **one named reader
with one pain** (*skeleton* #2). The `service-page` skill governs execution.

> **`ServicePage.astro` must be MODIFIED (see §4):** its current "Истински
> пример / exampleClient / exampleResult" section is a de-identified
> mini-case-study and is **forbidden** (constitution Principle 1). Replace that
> slot with a metric-free **"Какво точно правим" specificity block** — the exact
> standard deliverables/steps described so operationally that only a
> practitioner could have written them (*Building trust* #1). This is the core
> proof engine on every service page.

Shared section order:

1. **Hero** — H1 = "[Service] that [outcome]" (e.g. "Google Ads, които водят
   клиенти, а не разходи") + one problem/outcome sentence + single booking CTA +
   quiet phone link. *Belief:* "this is exactly my problem." (*skeleton* #1)
2. **Problem block (PAS)** — 2–3 sentences in the reader's voice ("Вие сте…
   опитахте… сега Ви трябва…"). *Belief:* "they understand my situation."
   (*skeleton* #2)
3. **„Ето какво получавате"** — concrete, scannable list of the **actual named
   deliverables** in Вие-language; specificity is the competence signal.
   *Belief:* "they clearly know how to do this." (*skeleton* #3; *Building
   trust* #1) — this is the replacement for the dropped example block.
4. **„За кого е / За кого не е"** — qualify out loud + an honest "кога нямате
   нужда от нас" with a real alternative. *Belief:* "they'll tell me the truth."
   (*skeleton* #4; *Building trust* #4)
5. **„Как работим"** — 4–6 jargon-free steps (безплатен разговор → план →
   настройка → пускане → отчет); each says what we do, what we need from you,
   and roughly how long (**ranges**); explicitly covers what happens **after**
   the call is booked. *Belief:* "low effort for me, predictable." (*skeleton*
   #5) Reuse the dark `sv-how` block.
6. **„Как се формира цената"** — plain explanation of how price is formed.
   *Belief:* "honest, not evasive." Whether a real "от X лв." shows is an owner
   decision (§7). (*skeleton* #6; *Building trust* #6)
7. **FAQ (6–10 Q)** — the objection-handling slot doing the reassurance work
   testimonials would: Трябва ли договор? Колко време отнема? Какво, ако спра?
   Чия е собствеността на сайта/акаунтите/данните? Какво правите Вие и какво —
   аз? *Belief:* "my specific worry is already answered." (*skeleton* #7;
   *Building trust* #8) Reuse `Faq`.
8. **Repeated CTA** — shared `FinalCta` band, outcome-specific + response time.

**Outcome-without-numbers rule** applies to every benefit: a concrete
before/after scene or an eliminated frustration in Вие-form, never a % or count
(*skeleton* → Outcome-without-numbers rule).

### 2.4 Per-service specifics

Same skeleton; the content differences are:

- **Websites & landing — `/uslugi/sait/`.** Reader: owner whose site is slow,
  dated, or doesn't turn visitors into enquiries. Deliverables: fast,
  mobile-first build; clear structure; one obvious action; the booking/contact
  path wired. The page itself is the proof — a flawless, fast site (*Building
  trust* #7; *Conversion rules → speed*). Siblings: GBP, tracking.
- **Google Business Profile — `/uslugi/google-biznes-profil/`.** Cites *Local SEO
  → Positioning the GBP service (metric-free)*. Frame around what's
  **controllable** (relevance + prominence) and say plainly **rankings can't be
  bought**. Lead deliverable: choosing/configuring the **exact right primary
  category** (+ genuine secondary categories, no padding). Position GBP as the
  "shop window on Google" that drives calls/messages/directions even before a
  website exists. Set up the contact paths Bulgarians use: Call button +
  WhatsApp + Messenger. Sell **upkeep** (real photos + posts) and **asset
  protection** (owned by client, hide home address for service-area businesses,
  no duplicates/name-stuffing). **Reviews = sell the system** (one-tap link/QR,
  ask-every-customer routine, reply-to-every-review), never promise a rating,
  never show testimonials. Siblings: websites, Google Ads.
- **Google Ads — `/uslugi/reklami-google/`.** Reader: owner who tried boosting
  and "burned money." Outcome framing: "клиенти, а не разходи." Deliverables:
  search intent → the right keywords, honest budget guidance, conversion
  tracking wired (ties to the tracking service). Siblings: tracking, GBP.
- **Facebook/Instagram ads — `/uslugi/reklami-facebook-instagram/`.** Reader:
  owner reaching new (not-yet-searching) customers. Deliverables: audience,
  creative, Meta pixel/events wired. Siblings: tracking, websites.
- **Tracking & measurement — `/uslugi/prosledyavane/`.** Cites gap #2 (§6).
  **Positioned as clarity & control, not reported results:** "знаете кои
  действия Ви носят обаждания и поръчки," GA4/GTM set up, one live dashboard
  that unifies ads + site. Salvage the metric-free "табло на живо vs месечен
  PDF отчет" contrast (`ResultsCompare`/`ReportingBlock` wording) **here**, as
  an explanation of *what you'll see*, never as a past result. Siblings: Google
  Ads, Meta ads. This page dogfoods gap #3 (the site instruments its own
  funnel).

### 2.5 How We Work — `/kak-rabotim/` (new page)

Cites: *Building trust without metrics* #3 (process transparency = direct
substitute for social proof) and *Homepage anatomy #4*.

1. **Hero** — *Job:* promise a clear, no-surprises process. *Belief:* "I won't
   be baffled or locked in."
2. **The steps** — *Job:* spell out each step, **what the client provides** at
   each stage, timelines as **ranges**, and what **is / isn't** included.
   *Belief:* predictability; also lets wrong-fit buyers self-disqualify. (Reuse /
   expand `HowWeWork`.)
3. **Risk reversal** — *Job:* "no long-term contract — cancel anytime" + "free
   call, no obligation" + "what you walk away with from the call." *Belief:*
   "trying this is safe." (*Building trust* #5; `PromiseBlock`.)
4. **FAQ** (process/timeline Qs) → **FinalCta band.**

### 2.6 About — `/za-nas/` (founder-led)

Cites: *Building trust without metrics* #2 ("the honest people behind the
site — the single most underused asset").

1. **Founder intro (first person)** — *Job:* who you are, who you help, why you
   do this; a **genuine photo** (not stock), ideally a short founder video.
   *Message:* "a real, named person is accountable here." *Belief:* credibility
   through honesty (state what you've done, be honest about limits). *CTA:* face
   near the booking button.
2. **How we think / principles** — *Job:* the honest working philosophy
   (clarity, no lock-in, truth over hype). *Belief:* values fit.
3. **Where/who we work with (metric-free)** — *Job:* describe the kinds of
   businesses served **in words**. *Belief:* "they get businesses like mine."
4. **FinalCta band.**

> **Dropped from current About:** the "За кого работим" **client logo wall**
> (21cutz, Scaff-Rent, HairSupply28, Djidji Stil, with outbound links) and the
> real-client location photo ("21cutz, ж.к. Гоце Делчев"). A client logo wall is
> exactly the social-proof slot the research says to replace, and the
> constitution names these clients as not-to-reference (Principle 1; *Building
> trust* intro). Replace with words + the founder photo.

### 2.7 Contact — `/kontakt/`

Cites: *Conversion rules* (form = minimum fields → calendar, always a visible
confirmation) and gap #5 (booking mechanics + fallback).

1. **Hero** — *Job:* one screen with the big clickable phone + the booking CTA +
   Viber. *Belief:* "reaching a human is easy." (Largely the existing page.)
2. **"Какво става в тези 30 минути"** card — *Job:* de-risk the call. *Belief:*
   "no pressure, I'll get something useful." (*Building trust* #5.)
3. **Lead form (fallback for non-bookers)** — minimum fields (name, phone/email,
   one line "what you need") + required GDPR consent checkbox + privacy link →
   visible confirmation; `generate_lead` event. Stays hidden until
   `FORM_ENDPOINT` is set (gap #1, #5). *Belief:* "I can reach them even if I
   won't book a slot."
4. **FAQ** → **Footer** (no duplicate CTA band here; `cta={false}`).

---

## 3. Trust model — how each page earns trust without metrics/case studies/testimonials

Cites: *Building trust without metrics (most important section)* throughout. The
four engines: **specificity of the standard process**, **founder presence**,
**process transparency / risk reversal**, and a **flawless, fast, real-org
site**. Specificity must describe the *generic, always-true standard process* —
**never a de-identified past client** (that is a forbidden case study).

| Page | Primary trust engine(s) | Concrete mechanism |
|------|------------------------|--------------------|
| Home | Specificity + founder + flawless site | Trust band naming the real tools; founder face near CTA; the page itself loads fast and flawlessly (*#1, #2, #7*) |
| Services hub | Qualification | "Кога ще Ви кажем да не харчите" advises against spending → advisor not salesperson (*#4*) |
| Every service page | **Specificity (core engine)** | The "Какво точно правим" deliverables/steps block, written so only a practitioner could (*#1*); no example clients |
| GBP page | Specificity + honesty | Name literal steps (category, service areas, buttons, photo structure, review routine); state rankings can't be bought (*#1*; *GBP positioning*) |
| Tracking page | Transparency of *what you'll see* | Clarity framing, not reported numbers (gap #2) |
| How We Work | Process transparency + risk reversal | Steps, client inputs, time **ranges**, is/isn't included; "no lock-in, cancel anytime," "free, no obligation" (*#3, #5*) |
| About | Founder presence | First-person intro, real photo/video, honest about limits (*#2*) |
| Contact | Real-org signals + risk reversal | Clickable phone, direct email with stated response time, "what happens in 30 min," GDPR visible (*#7*) |
| All pages | Flawless-site infrastructure | HTTPS, consistent NAP, visible privacy, **zero broken links / dead buttons / typos**, AA contrast, fast LCP / low CLS (*#7*; Stanford Web Credibility Project, the one named-source figure) |

**Pricing stance** (every service page + FAQ): explaining *how* price is formed
reads as honest; hidden pricing reads as evasive (*#6*). **Schema honesty:** ship
LocalBusiness + per-page Service + FAQPage + BreadcrumbList, but **no
Review/AggregateRating** (*#9*; *Local SEO → Schema*).

---

## 4. Component inventory

Existing inventory in `src/components/`, `src/pages/`, `src/content/`,
`src/lib/`, `src/data/`. Classified reuse / modify / new / **drop**.

### Reuse as-is (or near-as-is)

- **`Header.astro`** — update nav array: remove `Проекти` (`/proekti/`), add
  `Как работим` (`/kak-rabotim/`); keep logo, CTA, phone, mobile menu.
- **`Footer.astro`** — replace the `/proekti/` footer link with the five service
  routes + `Как работим`; everything else (CTA band toggle, NAP, Viber, cookie
  settings, mobile bar) stays.
- **`CtaButton.astro`** — the single accent CTA; reuse everywhere. (Depends on
  `BOOKING_URL`, which still holds a personal cal.com name — see §5 / gap #5.)
- **`Booking.astro`** — cal.com modal + inline embed + `booking_confirmed`
  event; reuse (gap #5).
- **`ConsentBanner.astro`** — GDPR/Consent-Mode-v2 banner; reuse (gap #1).
- **`FinalCta.astro`** + **`CallSteps.astro`** — shared closing CTA band; reuse.
- **`Faq.astro`** (+ `Placeholder.astro`) — reuse on every service page, hub,
  How We Work, Contact.
- **`HowWeWork.astro`** — reuse as the Home preview; extend into the
  `/kak-rabotim/` page body.
- **`HeroDashboard.astro`** — realistic dashboard hero visual; reuse (*Homepage
  anatomy #1* wants the real dashboard, not stock).
- **`ClientsMarquee.astro`** — **tools/platforms** strip (Google Ads, Meta,
  Looker, GA4, WordPress, Woo, Shopify, Brevo). This is **not** a client logo
  wall, so it is allowed and wanted (*Homepage anatomy #2*). Reuse; consider
  renaming to `ToolsMarquee` to avoid the "Clients" misnomer.
- **`Services.astro`** — Home services grid; reuse. Can also back the hub cards.
- **`PromiseBlock.astro`** — no-lock-in / risk-reversal block; reuse on How We
  Work (*Building trust* #5).
- **`Chip.astro`** — generic UI; reuse where needed.
- **`ReportingBlock.astro`** — metric-free "табло на живо" contrast; **re-home**
  onto the tracking service page (it has a TODO for a dashboard image, kept as a
  `[ПОПЪЛНИ]`).

### Modify

- **`ServicePage.astro`** — **remove** the "Истински пример / exampleClient /
  exampleResult" section (forbidden de-identified case study) and its props.
  **Add** a "Какво точно правим" specificity slot and a "За кого е / За кого не
  е" slot. Keep hero, "Какво получавате," dark "Как протича," FAQ, footer CTA.
  Add the pricing-explanation section (§2.3 #6). (*skeleton*; *Building trust*
  #1.)
- **`za-nas.astro`** — remove the client logo wall and the client location photo
  (§2.6); rebuild as the founder-led page.
- **`uslugi/index.astro`** — strip the long per-service detail and the embedded
  client imagery (`landing-21cutz`, `photo-21cutz-interior`,
  `photo-scaffrent-boyana`, `photo-hairsupply-product`, etc.); rebuild as the
  lean hub (§2.2).
- **`index.astro`** — drop `<ResultsCompare />`; add the founder note section
  (§2.1 #5).
- **`Base.astro`** — keep head/analytics/consent scaffolding; **update the
  inline `LocalBusiness` JSON-LD** to a fuller block with a stable `@id`,
  `areaServed`, and `sameAs` to socials/GBP; add per-page Service + FAQPage +
  BreadcrumbList (via `seo-specialist`) (*Local SEO → Schema*; gap #7).

### New components / pages

- **`FounderNote.astro`** — real name + face + honest "why," placed near a CTA;
  used on Home and About (*Building trust* #2). Photo is a `[ПОПЪЛНИ]` asset.
- **`/kak-rabotim/` page** — the How We Work page (§2.5).
- **404 page** (`src/pages/404.astro`) — on-brand, links back into the funnel
  (gap #7).
- **(Optional) `ContactFallback`** — WhatsApp + Messenger links if the owner
  confirms those channels (gap #5 / §7). Currently only phone/Viber/email exist
  in `site.ts`.

### DROP — case-study content removed per the constitution

Constitution Principle 1 drops all case studies/testimonials/client proof. The
following are **deleted** (old versions remain in git history):

- **`src/content/cases/`** — all four: `21cutz.md`, `scaff-rent.md`,
  `hairsupply28.md`, `djidji-stil.md`.
- **`src/content.config.ts`** — the entire `cases` collection definition
  (schema with `results`, `heroStats`, `highlight`, `adsMath`, `chart`,
  `quote`, etc.). Remove the collection (the file can stay with no collections or
  be deleted if nothing else uses it).
- **`src/lib/cases.ts`** — case loader/`getPublishedCases`/`withCaseLink`.
- **`src/data/projects.ts`** — projects list for `/proekti/`.
- **`src/components/ResultsCompare.astro`** — dropped from Home (its metric-free
  wording is salvaged into the tracking page, not shown as proof).
- **`src/components/SelectedProjects.astro`** — reads published cases; remove.
- **`src/components/ProjectCard.astro`** — case/project card; remove.
- **`src/pages/proekti/index.astro`** and **`src/pages/proekti/[slug].astro`** —
  the case-study pages; remove the whole `/proekti/` route.

**What dropping this removes / requires:**
- The entire `/proekti/` route and every internal link to it (Header, Footer,
  Home, `uslugi/index`, SelectedProjects) — each must be updated or it becomes a
  broken link (violates *Building trust* #7).
- All hero/landing/interior client images referenced only by case/project code
  become unused assets (e.g. `hero-21cutz.jpg`, `hero-scaffrent.jpg`,
  `landing-*.png`, `photo-*-*.jpg`); prune to keep the build clean.
- The `highlight` metric that `faq.ts` quotes (the 272 € 21cutz line) and the
  per-case numbers must be **removed** from `src/data/faq.ts` (they are the exact
  metrics the constitution forbids) — see §5.
- `withCaseLink`/`caseReady` conditional logic anywhere else must be removed.
- Old `/proekti/...` URLs must be added to the **redirect map** (gap #7) so
  inbound links/ranking aren't dropped.

---

## 5. Content inventory

What text each section needs, and — critically — which facts are **unknown** and
must be marked `[ПОПЪЛНИ: …]` (never invented; constitution Principle 1; the
build fails on surviving markers via `scripts/check-placeholders.mjs`).

**Known / reusable (grounded):** service names and plain descriptions
(constitution ground truth + `Services.astro`); the five tool/platform names
(`ClientsMarquee`); contact facts (`site.ts`: phone, Viber, email); the "what
happens in 30 minutes" copy (`kontakt.astro`, `CallSteps`); the privacy policy
(`poveritelnost.astro`); the metric-free process steps (`HowWeWork`); the
metric-free dashboard contrast wording (`ReportingBlock`).

**Per page, copy needed (copywriter, within `brand-system` + `service-page`
skills):** headline + subheadline (Home, each service, each page hero); trust
band line; service card outcome lines; PAS problem blocks; "Какво получавате"
deliverable lists; "За кого е / не е" + honest alternatives; step copy with time
**ranges**; pricing-formation explanation; 6–10 FAQ Q&A per service; founder
intro; meta titles (<~60 chars, clarity differentiator not a number) and meta
descriptions (~150–160 chars ending in the booking CTA) (*Local SEO → Title
formula*).

**Unknown facts → `[ПОПЪЛНИ]` (do not invent):**

- **Founder identity** — name, photo, short bio, "why I do this," optional video.
  `[ПОПЪЛНИ: име, снимка и кратка история на основателя]` (blocks Home founder
  note + About).
- **Business NAP / address** — the privacy policy intentionally lists **no legal
  entity or address** (owner decision 2026-10-30). Footer/Contact/schema need a
  consistent public address **or** an explicit service-area statement.
  `[ПОПЪЛНИ: публичен адрес или зона на обслужване + линк към GBP]`.
- **Step timeframes** — real ranges per service step (`flags.ts` notes these were
  never supplied). `[ПОПЪЛНИ: срок за всяка стъпка — диапазон]`.
- **Pricing** — whether to show "от X лв." and the starting figures; `faq.ts`
  holds `SITE_PRICE_FROM` / `ADS_MGMT_PRICE_FROM` / `LOCAL_ADS_BUDGET_FROM`, all
  `null`. `[ПОПЪЛНИ: ценова позиция]` (owner decision, §7).
- **Invoice answer** — `INVOICE_ANSWER` is `null` in `faq.ts`.
  `[ПОПЪЛНИ: отговор на „Издавате ли фактура?"]`.
- **FAQ answers** — several service FAQs have questions but no confirmed answers
  (`flags.ts`). `[ПОПЪЛНИ: отговор]` each.
- **Dashboard image** — `ReportingBlock`/`HeroDashboard` want a presentable,
  **non-client** dashboard shot (`src/assets/dashboard-bg.jpg`).
  `[ПОПЪЛНИ: примерно табло без клиентски данни]`.
- **Team booking link** — `BOOKING_URL` still contains a personal name
  (`site.ts` TODO). `[ПОПЪЛНИ: екипен cal.com линк]`.
- **Lead-form endpoint** — `FORM_ENDPOINT` empty; form stays hidden until set.
  `[ПОПЪЛНИ: endpoint за формата]`.
- **Riddle's own GBP URL** (for footer "practise what it sells").
  `[ПОПЪЛНИ: линк към Google бизнес профила на Riddle]`.

**Must be REMOVED, not placeholdered** (they are forbidden metrics, already in
the tree): the 272 € 21cutz figure and all case numbers in `src/data/faq.ts`,
and every client name/logo/photo listed in §4.

---

## 6. The nine gaps from research.md — resolutions

Cites: research.md → *Gaps the spec MUST resolve*.

1. **GDPR / consent (hard requirement).** **Resolved.** Keep `ConsentBanner`
   (Consent Mode v2, localStorage `rm_consent_v1`, analytics/ads categories) and
   the "Настройки за бисквитки" footer control. The lead form already carries a
   **required consent checkbox + privacy link** (`kontakt.astro`). Analytics are
   consent-gated in `Base.astro`. Privacy policy at `/poveritelnost/` stays.
   *Open:* confirm the policy text covers WhatsApp/Messenger if those are added
   (§7).
2. **Metric-free tracking/measurement positioning.** **Resolved.** Positioned as
   **clarity & control** ("знаете кои действия Ви носят обаждания и поръчки"),
   showing *what you'll see* (one live dashboard unifying ads + site), never
   reported results. Salvage the `ReportingBlock`/`ResultsCompare` contrast here
   (§2.4). Dashboard image is a non-client `[ПОПЪЛНИ]`.
3. **Instrument the site's own booked-call funnel.** **Resolved.** Already wired
   and kept: `cta_click`/`phone_click`/`viber_click`/`email_click` (Base.astro),
   `booking_confirmed` (Booking.astro + `/blagodarim/`), `generate_lead`
   (kontakt form). Internal measurement is allowed (not *displayed*) and dogfoods
   the tracking service. *Note:* funnel completeness depends on the team
   `BOOKING_URL` and the form endpoint being set (§5).
4. **Accessibility (WCAG / EU Accessibility Act).** **Resolved as a standing
   requirement.** AA contrast via the token tiers (brand-system); keyboard nav +
   focus trap already in `Header`; meaningful `alt` text / decorative empty alt
   (as in `ProjectCard`'s pattern — carry the discipline forward); respect
   `prefers-reduced-motion` (already honored in Base/Header/Hero). `qa-tester`
   verifies at mobile + desktop before ship (constitution Principle 6).
5. **Booking mechanics + non-booking fallback.** **Resolved + one open item.**
   Calendar = **cal.com** (wired: modal + inline + confirmation + thank-you).
   Fallback = the clickable **phone**, **Viber**, **email** (site.ts) and the
   **lead form** (hidden until `FORM_ENDPOINT` set). **Open:** add **WhatsApp +
   Messenger** — research names them as real BG contact paths (*GBP positioning*;
   *Adaptations*) but they are **not** in `site.ts`; and **form spam/bot
   protection** (honeypot or similar) needs a choice. → §7.
6. **Language scope.** **Decision: Bulgarian-only** (constitution + brand-system:
   everything user-facing is BG). No `hreflang`, no locale routing, no `/en/`.
   Re-open only if the owner confirms an English version is needed (§7) — it
   would change URLs, hreflang, and schema.
7. **Technical SEO + migration.** **Resolved as scope for `seo-specialist`.**
   Keep `@astrojs/sitemap` (already excludes `/blagodarim/`); keep per-page
   canonicals (Base.astro). Add: `robots.txt`, a **404 page**, LocalBusiness
   (stable `@id`) + per-page Service + FAQPage + BreadcrumbList schema, **no
   Review/AggregateRating**. **Build a redirect map** covering at minimum the
   removed `/proekti/` and `/proekti/[slug]/` URLs, plus any OLD-site URLs the
   owner supplies (§7). Redirects implemented at the host/`astro` layer during
   build.
8. **Honest expectations.** **Resolved.** Service/FAQ copy states plainly that a
   new domain has no authority and local-SEO results take time (metric-free,
   builds trust). **No "last updated" freshness cue** on marketing pages unless
   an editorial owner commits to maintaining it — otherwise it becomes a
   stale-date liability. (The privacy policy's dated "Последна промяна" is fine;
   it has a clear owner.)
9. **Brand/visual dependency.** **Stated explicitly.** All layout, color, type,
   spacing, and the single-accent CTA rule derive from the **`brand-system`
   skill** + `src/styles/global.css` `:root`; the `service-page` skill governs
   service/landing structure. Design work (web-designer) and copy (copywriter)
   must load those skills. A future visual redesign may change tokens but must
   re-establish an equally strict single-accent, AA-safe system (constitution
   Principle 4).

---

## 7. Open questions (for the OWNER)

These need an owner decision before the affected work can finish. The first four
are carried verbatim from research.md → *Open questions for the owner*; the rest
were surfaced while writing this spec.

- **Show a real starting price ("от X лв.") per service, or only explain how
  pricing is formed?** (Both are metric-free-honest; it's a positioning choice.)
  Blocks the pricing section on every service page and the price-dependent FAQ
  lines in `src/data/faq.ts` (`SITE_PRICE_FROM`, `ADS_MGMT_PRICE_FROM`,
  `LOCAL_ADS_BUDGET_FROM`).
- **Target specific cities with distinct pages, or a stated service area only?**
  (Do NOT mass-produce templated city pages.) Decides whether we add a few
  genuinely distinct city pages or keep service-area + schema geography, and what
  the NAP/areaServed says.
- **English version ever needed?** (Affects URLs, hreflang, schema.) Current
  decision: Bulgarian-only — confirm.
- **Is there an old-site URL list to build the redirect map from?** Needed beyond
  the known `/proekti/*` removals so the rebuild doesn't drop existing
  links/ranking.

Additional owner decisions this spec surfaced:

- **Founder identity for the founder-led pages** — name, photo, short honest
  "why," optional video. Without it the Home founder note and About page cannot
  ship (they would otherwise invent a person).
- **Public NAP / address vs. service-area statement.** The privacy policy
  deliberately lists no legal entity/address; the footer, Contact page, and
  LocalBusiness schema need a consistent public address *or* an explicit "работим
  в зона …" statement, plus the link to Riddle's own GBP.
- **WhatsApp + Messenger as contact channels?** Research recommends them for this
  audience, but they aren't in `site.ts`. If yes: provide the numbers/links and
  confirm the privacy policy covers them.
- **Team booking link + lead-form endpoint.** `BOOKING_URL` still contains a
  personal cal.com name; `FORM_ENDPOINT` is empty (the contact form stays hidden
  until set). Provide the team cal.com link and the form endpoint.
- **Form spam/bot protection** — approve a lightweight approach (honeypot /
  simple challenge) for the lead form before it goes live.
- **Pricing figures / invoice answer** — if prices are shown, supply the starting
  numbers; supply the "Издавате ли фактура?" answer (`INVOICE_ANSWER` is null).
