# B. Product Requirements Document

**Product:** Frame  
**Document type:** Phase 1 PRD with Phase 2/3 intent  
**Status:** Planning — do not implement until [open decisions](./12-open-decisions.md) are reviewed  
**Related:** [Strategy](./01-product-strategy.md) · [Sitemap](./03-sitemap.md) · [Flows](./04-user-flows.md) · [Schema](./05-database-schema.md) · [Architecture](./06-technical-architecture.md)

---

## 1. Product vision

Frame is a premium two-sided marketplace where customers discover, compare, message, and book professional photographers and videographers.

The product must feel like a luxury creative studio, not a freelancer dashboard. Photography is the interface. Trust is the conversion mechanic. The booking object is the system of record.

**Vision statement:**  
The most trusted way to find the right photographer or videographer for any important moment — and the most elegant way for those creatives to run a premium practice.

**North-star loop:**  
Discovery → Trust → Communication → Booking → Payment → Delivery → Review → Repeat

---

## 2. Target users

Three primary user types. A person may hold more than one role over time (a photographer can also book another creative). Roles are additive, not exclusive.

| User type | Job | Primary surface |
| --- | --- | --- |
| **Customer** | Hire the right creative for a specific moment | Public marketplace + customer studio |
| **Creative** | Win well-fitted work and present a premium brand | Public profile + creative studio |
| **Admin** | Keep the marketplace trustworthy and operable | Admin console |

Future user type (schema only in MVP):

| User type | Job | Phase |
| --- | --- | --- |
| **Company member** | Book on behalf of a brand / team | Phase 2 |

---

## 3. User personas

### C1 — Amelia, the couple

- 31, planning a wedding in 9 months, London / Cotswolds.
- Has a Pinterest board and a budget range, not a brief.
- Needs: style fit, personality, availability on one immovable date, transparent packages.
- Fear: hiring someone whose Instagram is better than their actual delivery.
- Success: a creative she trusts enough to stop searching.

### C2 — James, the startup operator

- 28, Head of Ops at a Series A company. Demo day in 3 weeks.
- Needs: someone who has shot conferences, can work fast, invoice later (Phase 2), and will not need art-directing.
- Fear: a no-show or a “content creator” who cannot run a room.
- Success: one trusted creative, then a shortlist for the next four events.

### C3 — Nadia, the real-estate producer

- 36, produces listings for a boutique agency. Weekly volume.
- Needs: consistent style, predictable turnaround, travel radius, repeat booking.
- Fear: flaky availability and inconsistent editing.
- Success: a saved roster she can rebook in minutes.

### C4 — Tom, the brand marketer

- 34, in-house at a consumer brand. Product launch + social cut-downs.
- Needs: stills + short-form video, maybe drone, usage rights clarity.
- Fear: hidden extras and slow delivery.
- Success: a package he can approve internally without a 12-email thread.

### R1 — Sofia, the photographer

- 29, wedding + portrait specialist. Strong portfolio, weak ops.
- Needs: a profile that looks like her studio site, packages she controls, inquiries with dates and budgets, calendar control.
- Fear: looking cheap, tire-kickers, platform taking her brand.
- Success: fewer, better inquiries and a public home she is proud to share.

### R2 — Marcus, the videographer

- 33, corporate + documentary. Owns a drone, small kit list.
- Needs: to show films (not only stills), define day rates as packages, signal equipment and travel.
- Fear: being briefed like a TikTok intern.
- Success: corporate clients who rebook him for the season.

### A1 — Priya, the platform admin

- Marketplace operator / founder-operator.
- Needs: verify creatives, remove junk, see funnel health, intervene in disputes (Phase 2).
- Fear: unverified or low-quality supply leaking into search.
- Success: a clean, curated marketplace she can stand behind.

---

## 4. User journeys

Detailed diagrams live in [04-user-flows.md](./04-user-flows.md). Narrative versions:

### Customer — happy path (MVP)

1. Lands on homepage. Understands the offer in one screen.
2. Searches: photography, London, 14 June, Wedding.
3. Scans visual cards. Saves two. Opens three profiles.
4. Reviews portfolio, packages, availability, verification, reviews.
5. Requests a booking on the Signature package with date, time, venue, notes.
6. Messages if needed. Creative accepts.
7. Shoot happens offline. Creative marks complete. Customer confirms.
8. Customer leaves a verified review, optionally with photos.

### Creative — happy path (MVP)

1. Applies via Become a Creative.
2. Builds profile, uploads portfolio, defines services and packages, sets availability.
3. Admin verifies identity / portfolio (manual).
4. Profile goes live in search.
5. Receives a contextual booking request. Accepts or declines with a reason.
6. Completes the shoot. Marks delivered / complete.
7. Receives a review. Sees basic request analytics.

### Admin — happy path (MVP)

1. Reviews new creative applications.
2. Approves, requests changes, or rejects.
3. Monitors bookings and users.
4. Features a handful of creatives on the homepage.
5. Reads basic analytics: signups, live profiles, requests, accepts.

---

## 5. Feature list (MoSCoW)

Priority applies to **Phase 1** unless marked Not MVP.

### Public marketplace

| Feature | Priority | Notes |
| --- | --- | --- |
| Homepage with photography hero + search module | Must Have | Brand-critical |
| Search results with visual cards | Must Have | |
| Core filters: type, location, date, category | Must Have | |
| Filters: budget, rating, drone, studio, travel | Should Have | |
| Filters: experience, style, delivery time, equipment | Could Have | Style as tags in MVP if cheap |
| Creative public profile (portfolio-first) | Must Have | |
| Packages on profile | Must Have | |
| Reviews on profile | Must Have | |
| Category pages | Must Have | SEO + browse |
| Location pages | Should Have | Same template as category |
| How it works | Must Have | Trust |
| About | Should Have | |
| Pricing (how Frame charges — later customer fees) | Should Have | Explain future commission honestly |
| Become a creative | Must Have | |
| Journal / inspiration | Could Have | SEO; stub or 3 static pieces |
| Login / sign up | Must Have | |
| Legal: terms, privacy, cookies | Must Have | |
| 404 / empty states | Must Have | Premium empty states, not default |

### Customer

| Feature | Priority | Notes |
| --- | --- | --- |
| Sign up as customer | Must Have | |
| Search / save creatives | Must Have | |
| Request booking | Must Have | |
| View my requests & bookings | Must Have | |
| Messaging | Must Have | |
| Write review after completion | Must Have | |
| Profile / settings | Must Have | |
| Payments history | Not MVP | Phase 2 |
| Company account / teammates | Not MVP | Phase 2 |
| Quotes / custom proposals | Could Have | Custom request notes cover MVP |

### Creative

| Feature | Priority | Notes |
| --- | --- | --- |
| Apply / sign up as creative | Must Have | |
| Profile editor | Must Have | |
| Portfolio manager (images, collections) | Must Have | |
| Video / reel upload | Should Have | Images-first if storage is hard |
| Services + packages | Must Have | |
| Availability (date blocks + weekly hours) | Must Have | Simple model |
| Booking request inbox | Must Have | |
| Accept / decline | Must Have | |
| Mark complete | Must Have | |
| Messaging | Must Have | |
| Reviews received | Must Have | |
| Earnings | Not MVP | Phase 2 |
| Analytics beyond basics | Could Have | Profile views + request count in MVP |
| Equipment, travel, FAQs | Should Have | |
| Delivery file hosting | Not MVP | Phase 2/3 |

### Admin

| Feature | Priority | Notes |
| --- | --- | --- |
| User list / role view | Must Have | |
| Creative verification queue | Must Have | |
| Booking list | Must Have | |
| Categories + locations CRUD | Must Have | |
| Feature a creative | Should Have | |
| Basic analytics | Must Have | Counts + simple charts |
| Payments / payouts / disputes | Not MVP | Phase 2 |
| Review moderation | Should Have | Hide / restore |

### Platform / trust / economics

| Feature | Priority | Notes |
| --- | --- | --- |
| Email verification | Must Have | |
| Phone verification | Could Have | |
| Identity / portfolio / business verification (manual) | Must Have | Badges |
| Response rate / time (computed) | Should Have | Display if we have data |
| Commission engine | Not MVP | Schema in Phase 1 |
| Notifications (in-app) | Should Have | Email Could Have |
| Notifications (email / push) | Could Have / Not MVP | Email Should Have if cheap via provider |
| Cancellation / refund policy engine | Not MVP | Copy + fields in booking; enforcement in P2 |
| AI matching | Not MVP | Port only |
| Mobile apps | Not MVP | Responsive web is MVP |

---

## 6. MVP scope (Phase 1)

A customer can find a verified creative, judge their work, request a dated booking against a package, message them, and leave a review after a completed job.

A creative can publish a premium profile, manage portfolio and packages, set availability, and accept work.

An admin can approve creatives and see marketplace activity.

**In:** auth, search, profiles, portfolio, packages, availability, booking requests, messaging, reviews, admin verification, basic analytics, design system, SEO basics.

**Out:** money movement, payouts, file delivery platform, companies, AI, native apps, subscriptions, contracts, invoices.

**Definition of a successful MVP demo**

1. Seeded marketplace with ≥ 12 creatives, real-looking portfolios, 3 cities, all launch categories.
2. Guest search → profile → sign-up wall on request.
3. Customer request → creative accept → complete → review appears on profile.
4. Admin can approve a new creative and feature them.
5. Visual quality matches the design system on mobile and desktop.

---

## 7. Phase 2 scope

- Abstract payment provider + first adapter (likely Stripe)
- Deposit, remaining balance, full payment
- Payouts to creatives
- Cancellation, refund, reschedule workflows
- Email / in-app notification completeness
- Advanced reviews (photos, dimension weighting)
- Corporate accounts, seats, preferred creatives
- Richer availability (buffers, travel time, blackout sync)
- Featured / sponsored placements (paid or manual+)
- Delivery: hosted gallery or secure links with expiry
- Dispute case file
- Better analytics for creatives and admin

---

## 8. Phase 3 scope

- AI / embedding matching and “similar style”
- Native mobile apps
- Creative subscriptions
- Corporate marketplace (RFPs, rosters, MSAs)
- Automated contracts and invoicing
- Video delivery integrations (Frame.io, Pixieset, etc.)
- Multi-currency, multi-country tax
- Additional creative verticals
- Insurance / protection products

---

## 9. Information architecture

See [03-sitemap.md](./03-sitemap.md). Summary of spaces:

| Space | Audience | Auth | Visual job |
| --- | --- | --- | --- |
| Marketing / marketplace | Public | Optional | Editorial, photography-led |
| Customer studio | Customer | Required | Calm, booking-centric |
| Creative studio | Creative | Required | Portfolio + incoming work |
| Admin console | Admin | Required + role | Precise, not generic SaaS chrome |

Public marketplace and authenticated studios **must not share a “dashboard template” look**. Same tokens, different density and imagery.

---

## 10. Page-by-page requirements

### 10.1 Homepage — `/`

**Priority:** Must Have

**Purpose:** Communicate the offer in one viewport; start a search; inspire with real work.

**Hero**

- Headline: “Find the perfect photographer or videographer for your moment.”
- Supporting: “Discover talented creatives, explore their work, compare packages, and book with confidence.”
- Primary CTA: Find a Creative → `/search`
- Secondary CTA: Join as a Creative → `/become-a-creative`
- Full-bleed photography or silent cinematic still/video. No illustrations.

**Search module** (“What are you looking for?”)

| Field | Type | Required |
| --- | --- | --- |
| Type | Photography / Videography / Both | Yes (default Both) |
| Where | Location typeahead | No |
| When | Date | No |
| Type of shoot | Category | No |

CTA: **Search** → `/search` with query params.

**Other sections (Must / Should)**

- Featured creatives (curated) — Must Have
- Categories as large image tiles — Must Have
- How it works (3 steps) — Must Have
- Trust strip (verification, reviews, curated talent) — Must Have
- Journal teaser — Could Have
- Footer with IA links — Must Have

### 10.2 Search — `/search`

**Priority:** Must Have

**Layout:** filters (top on mobile, left on desktop) + results grid.

**Card (Must Have fields)**

- Large portfolio image
- Name, profile photo
- Location, specialty
- Rating + review count
- Starting price
- Short description (1 line)
- Verified badge (if any)
- Save (auth or prompt)
- CTA: View Profile

**Empty state:** refined, with suggestions to widen filters. Never a blank table.

**Sort (Should Have):** recommended, rating, price low/high, newest.

**Pagination:** cursor-based. 12–24 per page.

### 10.3 Creative profile — `/creatives/[slug]`

**Priority:** Must Have  
**This is the most important page in the product.**

**Must Have**

- Hero portfolio image or video
- Profile photo, name, verified badge(s)
- Location, rating, booking count, years of experience
- About
- Portfolio gallery / collections
- Services
- Packages with inclusions and price
- Availability (month view: available / requestable)
- Reviews
- Sticky CTA bar: **Request Booking** / **Message**
- Structured data for SEO

**Should Have**

- Equipment
- Delivery timelines
- FAQs
- Travel radius / fees copy
- Response rate / time

**Could Have**

- Similar creatives
- “Ask about a custom package”

Videographer profiles use the same template; media type and services differ, not the IA.

### 10.4 Category — `/categories/[slug]`  
### 10.5 Location — `/locations/[slug]`

Editorial intro + filtered search results. Must Have for categories; Should Have for locations.

### 10.6 How it works — `/how-it-works`

Customer path and creative path. Trust and verification explained. Must Have.

### 10.7 Pricing — `/pricing`

Explain that customers pay creatives’ package prices. Frame’s commission is charged to the creative (or split — **open decision**). No fake “plans” for customers in MVP. Should Have.

### 10.8 About — `/about`

Story, curation standard, contact. Should Have.

### 10.9 Become a creative — `/become-a-creative`

Aspiration + requirements + apply CTA. Must Have.

### 10.10 Journal — `/journal` + `/journal/[slug]`

Could Have. If skipped, omit nav link.

### 10.11 Auth — `/login` `/signup`

Email/password. OAuth Google as Should Have. Role intent: hire / offer services. Must Have.

### 10.12 Customer studio

| Route | Priority |
| --- | --- |
| `/studio` overview | Must Have |
| `/studio/bookings` | Must Have |
| `/studio/saved` | Must Have |
| `/studio/messages` | Must Have |
| `/studio/requests` | Must Have (can merge with bookings) |
| `/studio/reviews` | Must Have |
| `/studio/settings` | Must Have |
| `/studio/payments` | Not MVP |

### 10.13 Creative studio

| Route | Priority |
| --- | --- |
| `/create` overview | Must Have |
| `/create/profile` | Must Have |
| `/create/portfolio` | Must Have |
| `/create/services` | Must Have |
| `/create/packages` | Must Have |
| `/create/availability` | Must Have |
| `/create/requests` | Must Have |
| `/create/messages` | Must Have |
| `/create/reviews` | Must Have |
| `/create/analytics` | Could Have (basic numbers on overview) |
| `/create/earnings` | Not MVP |
| `/create/settings` | Must Have |

### 10.14 Admin

| Route | Priority |
| --- | --- |
| `/admin` | Must Have |
| `/admin/users` | Must Have |
| `/admin/creatives` | Must Have |
| `/admin/verification` | Must Have |
| `/admin/bookings` | Must Have |
| `/admin/reviews` | Should Have |
| `/admin/categories` | Must Have |
| `/admin/locations` | Must Have |
| `/admin/analytics` | Must Have |
| `/admin/payments` `/payouts` `/disputes` | Not MVP |

Admin may be visually quieter but must still use Frame tokens — not a default shadcn dashboard clone.

---

## 11. UX flows

See [04-user-flows.md](./04-user-flows.md) for diagrams.

**UX principles (normative)**

1. Portfolio first
2. Mobile first
3. Minimal friction
4. Trust before transaction
5. Premium visual design
6. Clear CTAs
7. Fast search
8. Simple booking
9. Transparent pricing
10. Excellent creative profiles

**Hard avoids**

- Cluttered dashboards
- Generic SaaS templates
- Excessive modals
- Too many colours
- Tiny typography
- Poor image cropping
- Multi-step booking wizards with more than 2 steps

**Booking UX rule:** one page, one column on mobile: package (preselected) → date → time → location → notes → submit. No carousel of steps.

---

## 12. Database architecture

Normative schema: [05-database-schema.md](./05-database-schema.md).

**Reasoning**

- `users` is identity. Role flags / `user_roles` allow a photographer to also book.
- `creative_profiles` is the public brand object (slug, bio, location, metrics).
- Services and packages are separate so a creative can offer Wedding Photography and Corporate Video with different packages.
- Portfolio collections group items; items can appear in one collection (MVP) and be tagged with categories.
- Bookings are the transactional spine. Even without payments, a booking has state, parties, package snapshot, and money fields (nullable).
- Package data is **snapshotted** onto the booking so later price edits do not rewrite history.
- Payments, payouts, disputes, companies exist as tables or clearly reserved relations so Phase 2 does not migrate in a panic.
- Reviews require `booking_id` and `status = completed` — no unverified reviews.
- Messaging conversations can attach to a booking or a pre-booking thread.
- Verification is a set of typed checks, not a boolean soup on the profile.
- Commission rules are data.

---

## 13. API architecture

See [06-technical-architecture.md](./06-technical-architecture.md).

**Style:** Next.js App Router Route Handlers + server-side domain functions. Not a separate Nest/Java service in MVP.

**Resources (logical)**

`/api/search` · `/api/creatives` · `/api/packages` · `/api/bookings` · `/api/messages` · `/api/reviews` · `/api/favorites` · `/api/me` · `/api/admin/*`

**Rules**

- All mutations authenticated except public reads.
- Authorization via Supabase RLS **and** server checks. RLS is not optional.
- Public APIs return DTOs, never raw table rows with PII.
- Errors: `{ code, message }` with stable codes.
- Versioning: unversioned `/api` until a breaking external client exists.

---

## 14. Authentication architecture

- Provider: Supabase Auth (email/password). Google OAuth: Should Have.
- Session: cookie-based via `@supabase/ssr` in Next.js middleware.
- Email verification required before a creative can go live; required before a customer can submit a booking (Must Have).
- Roles: `customer`, `creative`, `admin`. Stored in `user_roles` and mirrored in `app_metadata` for middleware.
- Admin: seeded, not self-serve signup.
- Creative application creates a profile in `draft` / `pending_review`.
- Password reset, session refresh, sign-out everywhere.

---

## 15. Payment architecture

**MVP:** no collection. Bookings store `currency`, `package_price_amount`, `deposit_amount`, `commission_bps` as snapshots (often null or estimated).

**Phase 2 contract (design now)**

```text
PaymentPort
  createCheckout(intent)
  capture / cancel
  refund
  handleWebhook(raw)
  createPayout(account, amount)    // or connect-style
```

- Providers: `stripe` adapter first candidate; `paymob` adapter must fit the same port.
- Never import Stripe/Paymob types into UI or booking state machine.
- Platform account vs creative connected account is a Phase 2 decision (see open decisions).
- Support deposit, remaining balance, full payment as `payment_intents` rows.

---

## 16. Storage architecture

| Bucket | Contents | Access |
| --- | --- | --- |
| `avatars` | Profile photos | Public read, owner write |
| `portfolio` | Images / posters | Public read for live items |
| `private-docs` | ID docs for verification | Admin + owner only |
| `message-attachments` | Images / PDFs | Conversation participants |
| `review-media` | Optional review photos | Public read if review published |
| `delivery` (P2) | Final galleries | Booking parties |

**Must Have:** image variants (thumb, card, hero) via transform or pre-generated sizes; lazy loading; max dimensions; MIME allow-list; virus/size limits.

**Should Have:** video upload for portfolio (short clips). If too heavy, poster + external URL in MVP.

**Not MVP:** full original RAW delivery, transcoding farm. Plan for Cloudflare Stream / Mux later.

---

## 17. Messaging architecture

- `conversations` between customer and creative, optional `booking_id`.
- Creating a booking request **reuses or creates** a conversation and posts a system message with booking context.
- `messages`: text, image, document, system.
- Read state per participant.
- Transport: Supabase Realtime on `messages` for the open thread.
- Attachments via `message-attachments` bucket, scanned for type/size.
- Notifications: in-app unread count Must/Should; email Could Have.

**Anti-abuse (Must Have basics):** rate limit, block/report (admin), no public inbox.

---

## 18. Admin architecture

- Separate route group `app/admin` with middleware role check.
- Audit log table for approve/reject, feature, hide review, impersonation-off (no impersonation in MVP).
- Verification is a queue of `verification_checks`.
- Analytics: SQL aggregates, not a third-party product in MVP (PostHog/event pipe is parallel — see §22).

---

## 19. Marketplace economics

Configurable, not hardcoded.

**MVP:** display package prices. Optional “from £X” on cards. No take.

**Phase 2 default recommendation:** 15% commission on GMV, creative-absorbed (customer sees package price). Alternative (open decision): customer booking fee.

Data model supports:

- `commission_rules` (percent bps, category, date range)
- `placement_products` (featured)
- `plans` (subscriptions)
- `invoices` (corporate)

Do not build a second marketplace (leads) unless strategy changes.

---

## 20. Security considerations

- RLS on every table. Default deny.
- Server-only service role. Never expose service key to the browser.
- Signed URLs for private objects.
- PII minimization: ID documents not in public buckets; retention policy.
- CSRF via same-site cookies; validate origins on webhooks (P2).
- Rate limits on signup, search, message, booking.
- Image EXIF strip on upload where possible.
- Admin 2FA: Should Have / Phase 2 if not free.
- Content security policy, secure headers.
- Dependency scanning in CI.
- No user-generated HTML without sanitization.
- Booking and review integrity: only participants; one review per party per booking.

---

## 21. Scalability considerations

- Search: indexed filters + one query; no N+1 card fetches.
- Images: CDN, sized variants, blur placeholders.
- Realtime: subscribe per conversation, not global.
- Postgres: indexes listed in schema doc; `search_documents` generated tsvector optional in Sprint 11.
- Horizontal: Vercel/Next + Supabase is enough through Phase 2.
- Matching port: `MatchingPort.rank(query, candidates)` — deterministic sort in MVP, embeddings later without rewriting search UI.
- Avoid chatty client-side Supabase as the only data layer for complex pages; use server loaders.

---

## 22. Analytics / events tracking

Product analytics are **Must Have** at event-schema level even if the vendor is a no-op logger in Sprint 1.

**Core events**

| Event | When |
| --- | --- |
| `search_submitted` | Search module or filters |
| `search_results_viewed` | Results rendered (count) |
| `creative_profile_viewed` | Profile |
| `portfolio_item_opened` | Lightbox |
| `package_selected` | CTA with package |
| `booking_started` | Request form opened |
| `booking_requested` | Submit |
| `booking_accepted` / `declined` | Creative action |
| `booking_completed` | Both sides or creative+confirm |
| `message_sent` | Message |
| `review_submitted` | Review |
| `creative_saved` | Favorite |
| `signup_completed` | Role |
| `creative_profile_published` | Admin approve or go-live |
| `cta_clicked` | Name + location |

Server events for bookings; client for UI. Identify user after auth. No PII in event props.

---

## 23. SEO strategy

Frame must rank for “wedding photographer {city}” and similar **without** becoming a thin directory.

**Must Have**

- Semantic HTML, unique titles/descriptions
- `generateMetadata` per category, location, profile
- Clean URLs: `/creatives/sofia-lane`, `/categories/weddings`, `/locations/london`
- JSON-LD `Person` / `LocalBusiness` / `Product` (packages) on profiles
- Sitemap.xml + robots.txt
- Canonical tags
- Fast LCP (hero image discipline)
- Indexable portfolio images with alt text from captions

**Should Have**

- Location × category pages only when ≥ N live creatives (avoid thin pages)
- Journal as editorial, not keyword stuffing

**Not MVP**

- Multi-language hreflang
- Programmatic thousands of empty city pages

---

## 24. Performance strategy

| Budget | Target |
| --- | --- |
| LCP (home, profile, search) | < 2.5s on mid mobile |
| CLS | < 0.1 (explicit image boxes) |
| INP | < 200ms |
| Search API | < 300ms p50 for default query |
| JS | Keep marketing pages light; no map SDK until needed |

Tactics: next/image, priority on hero only, font subset, server components by default, no client fetch waterfalls, virtualize nothing until lists are huge, paginate portfolio.

---

## 25. Recommended tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| App | Next.js (App Router) + TypeScript | SSR/SEO, RSC, one repo |
| UI | Tailwind CSS + custom tokens | Full control of premium aesthetic |
| Components | In-house primitives, not a dashboard kit | Avoid generic SaaS look |
| Backend | Supabase (Postgres, Auth, Storage, Realtime) | Fast MVP, RLS, storage |
| ORM / SQL | Drizzle or Supabase typed client + SQL migrations | Predictable schema |
| Validation | Zod | Shared forms/API |
| Payments | `PaymentPort` only in MVP | Stripe/Paymob later |
| Images | Supabase transform or imgproxy-compatible | Variants |
| Analytics | Plausible or PostHog (open decision) | Privacy-respecting |
| Email | Provider port (Resend candidate) | Transactional later |
| Hosting | Vercel + Supabase Cloud | Default; swappable |
| Testing | Playwright (critical flows) + Vitest (domain) | |

---

## 26. Folder structure

Recommended application layout (create in Sprint 0/1, not now):

```text
apps/web                    # Next.js app (or repo root /src if single app)
  app/
    (public)/               # marketing + marketplace
    (auth)/
    (customer)/studio/
    (creative)/create/
    (admin)/admin/
    api/
  components/
    ui/                     # primitives: Button, Input, Badge…
    marketing/
    marketplace/
    studio/
    admin/
  lib/
    domain/                 # booking, search, review rules
    db/
    auth/
    storage/
    payments/               # port + noop adapter
    matching/               # deterministic ranker
    analytics/
  styles/
    tokens.css
supabase/
  migrations/
  seed.sql
  policies/
docs/                       # this planning set
```

Single Next.js app at repo root is also acceptable if the team is small. Do not add a monorepo until there is a second surface (mobile, workers).

---

## 27. Development roadmap

| Window | Outcome |
| --- | --- |
| Sprint 0 | Foundation plan executed: repo, tokens, env, decisions logged |
| Sprints 1–2 | Shell, design system, auth, schema, public brand pages |
| Sprints 3–4 | Search + profiles + portfolio |
| Sprints 5–6 | Creative studio: profile, packages, availability |
| Sprints 7–8 | Bookings + messaging |
| Sprints 9–10 | Reviews, customer studio, admin |
| Sprint 11 | SEO, performance, seed, QA |
| Sprint 12 | Launch-readiness buffer |
| Phase 2 | Money, notifications, corporate |
| Phase 3 | Matching, mobile, subscriptions |

---

## 28. Sprint breakdown

Normative plan: [09-sprint-plan.md](./09-sprint-plan.md). One-week sprints. Working increment every week.

---

## 29. Acceptance criteria (product-level)

Phase 1 is accepted when all of the following are true:

1. A guest can complete search and view a creative profile on mobile and desktop without layout breakage or unstyled images.
2. A new customer can sign up, save a creative, request a booking, message, and review a completed booking.
3. A new creative can apply, complete profile + ≥ 8 portfolio images + ≥ 1 package + availability, and appear in search only after admin approval.
4. Booking states work: `requested → accepted → completed` and `requested → declined`.
5. Reviews exist only for completed bookings; one customer review per booking; dimensions stored.
6. Admin can approve/reject creatives, list bookings, manage categories/locations, and see basic counts.
7. No payment provider is referenced in booking UI copy as if live.
8. Lighthouse / Web Vitals on home and a profile meet the performance budget on a mid-range mobile profile, or known exceptions are documented.
9. Design review: pages do not look like a default dashboard template.
10. Automated tests cover auth, booking state machine, and the request → accept → review path.

Story-level criteria: [08-mvp-backlog.md](./08-mvp-backlog.md).

---

## 30. Risks and technical decisions

See [12-open-decisions.md](./12-open-decisions.md) for the full decision log.

**Already recommended (pending confirmation)**

| Topic | Recommendation |
| --- | --- |
| Brand name | Frame (matches FRAME101) |
| Launch market | UK, GBP, English |
| Backend | Supabase |
| App | Next.js App Router, single app |
| Payments in MVP | Schema + port only |
| Matching | Deterministic ranker behind a port |
| Video | Should Have; images can ship first |
| ORM | Drizzle + SQL migrations |
| Commission payer | Creative-absorbed 15% in Phase 2 |

**Key risks**

- Scope creep into payments and B2B
- Generic UI if we adopt a dashboard kit
- Slow images destroying the brand
- RLS mistakes leaking messages or ID documents
- Thin supply at launch
- Disintermediation before Phase 2 payments
