# I. Sprint Plan

**Cadence:** 1-week sprints  
**Team assumption:** 1–2 implementers (human + Cursor) plus a founder-reviewer for design/ops  
**Increment rule:** every sprint ends with something runnable on a URL or `next dev`

Shared **Definition of Done** (all sprints):

- Typecheck and unit tests pass
- Story acceptance criteria met
- Responsive check at 390 and 1280 widths for touched public pages
- No new payment-provider coupling
- Tokens used; no one-off hex in feature code
- Events fired for new user-facing actions
- Demo-able in 10 minutes

Shared **Definition of Ready**:

- Story exists in the backlog with AC
- Design tokens sufficient (no blocking mock required if recipe exists)
- Dependencies listed

---

## Sprint 0 — Foundation (planning already produced)

See [11-sprint-0-foundation.md](./11-sprint-0-foundation.md).

**Goal:** Decisions logged; repo and environments ready to write product code on Monday of Sprint 1.

---

## Sprint 1 — Shell, tokens, schema, auth start

**Sprint Goal:** A branded empty app with working email auth and a migrated database.

### User stories

- F-001 Scaffold
- F-002 Migrations + seed taxonomy
- F-003 Ports
- D-001 Primitives
- D-002 Public layout (can be wired to placeholder pages)
- A-001 Sign up / log in (start)
- A-002 Guards (partial)

### Tasks

- Create Next.js app, Tailwind, tokens.css, fonts
- Folder structure per architecture doc
- Supabase project + migrations + RLS skeleton
- Auth pages using design system
- Middleware stubs

### Dependencies

- Confirm brand name, market, Supabase project (open decisions)

### Acceptance criteria

- Visitor sees Frame header/footer and login
- User can register and appear in `users`
- `categories` seeded

### Demo

- Sign up, log out, log in, show `/dev/ui` primitives on ice/navy

### Risks

- Auth cookie/SSR issues; font loading CLS

---

## Sprint 2 — Public brand + auth complete

**Sprint Goal:** Marketing pages feel like the product; roles and guards are real.

### Stories

- A-001 complete, A-002, A-004
- P-001 Homepage (can use placeholder featured)
- P-002 How it works
- P-003 Become a creative
- P-006 Legal
- P-004 / P-005 if time (Should Have)

### Tasks

- Hero + search module (submits to `/search` even if results are empty)
- Role intent on signup
- Draft creative profile on creative signup
- Footer IA

### Dependencies

- Licensed hero imagery

### Acceptance

- Homepage matches design recipe
- Creative signup → `/create` accessible
- Customer → `/studio` accessible, `/admin` denied

### Demo

- Full homepage scroll on mobile and desktop; two signup paths

### Risks

- Hero performance; copy not locked

---

## Sprint 3 — Search

**Sprint Goal:** Guests can filter a seeded (even small) set of creatives.

### Stories

- S-001, S-002
- S-005 (save may be stubbed if favorites table ready)
- S-007 Category pages
- Q-003 start (3–4 seed creatives minimum this week)

### Tasks

- Search API + MatchingPort deterministic
- Cards
- Filter UI (sheet on mobile)
- Date vs availability_blocks

### Dependencies

- Seed profiles or factory

### Acceptance

- Query params round-trip
- Empty and populated states
- Only `live` profiles

### Demo

- Filter London / Weddings / date; open a card

### Risks

- Slow queries without indexes; ugly cards if images missing

---

## Sprint 4 — Public profiles

**Sprint Goal:** The profile is portfolio-first and worthy of the brand.

### Stories

- R-001, R-002
- R-004 if time
- S-003 extended filters if search is stable

### Tasks

- Profile DTO
- Gallery + lightbox
- Packages display
- Month availability
- Sticky CTAs (auth gate)

### Acceptance

- All Must Have profile sections
- JSON-LD + metadata
- Hidden draft profiles 404

### Demo

- Scroll a wedding photographer profile on a phone

### Risks

- Image layout shift; over-scoped video

---

## Sprint 5 — Creative studio: profile & portfolio

**Sprint Goal:** A creative can build a real profile and upload work.

### Stories

- C-001, C-002
- Signed uploads to Storage

### Tasks

- Editors with autosave or explicit save
- Collection CRUD
- Completeness meter

### Dependencies

- Storage buckets + policies

### Acceptance

- 8 images uploadable
- Public profile updates only when live (drafts stay private)

### Demo

- Upload a collection, set cover, preview

### Risks

- Upload UX; large files; EXIF

---

## Sprint 6 — Packages, availability, submit

**Sprint Goal:** A creative can become reviewable by admin.

### Stories

- C-003, C-004, C-005, C-006
- N-001 start (admin can at least flip status if queue UI is thin)

### Tasks

- Package inclusions editor
- Calendar blocks
- Submit validation
- Starting price denormalisation

### Acceptance

- Cannot submit without minimums
- Status `pending_review`

### Demo

- Create Essential / Signature packages; block a weekend; submit

### Risks

- Timezone bugs; price unit mistakes (pounds vs pence)

---

## Sprint 7 — Booking requests

**Sprint Goal:** The marketplace becomes transactional (request/accept), not a directory.

### Stories

- B-001, B-002, B-006
- B-003 if time
- C-006 requests on overview

### Tasks

- Domain state machine + tests
- Request form on profile
- Creative inbox
- Snapshots
- Unique open request index

### Acceptance

- Customer request → creative accept/decline
- History immutable to package edits

### Demo

- Two browsers: couple requests, photographer accepts

### Risks

- Race on double submit; leaking another user’s bookings

---

## Sprint 8 — Messaging

**Sprint Goal:** Parties can talk in context of a booking.

### Stories

- M-001, M-002, M-004
- M-003 Should Have
- T-001 start

### Tasks

- Conversation attach
- Realtime subscription
- Unread
- System messages on state change

### Acceptance

- Message from profile without booking
- Booking thread shows package/date card
- Participants only

### Demo

- Live message between two roles

### Risks

- RLS on messages; noisy realtime

---

## Sprint 9 — Complete, review, customer studio

**Sprint Goal:** The flywheel can produce public proof.

### Stories

- B-003, U-001–U-004
- U-005/U-006 Should Have
- B-004/B-005 Should Have

### Tasks

- Complete + review eligibility
- Rating aggregate trigger
- Saved list
- Settings

### Acceptance

- Unverified review impossible
- Review appears on profile
- Customer can see all bookings

### Demo

- Complete a shoot and publish a 5-dimension review

### Risks

- Fake reviews if complete is too easy — acceptable in MVP with audit

---

## Sprint 10 — Admin

**Sprint Goal:** Ops can run a curated market.

### Stories

- N-001–N-004, N-007
- N-005, N-006 Should Have

### Tasks

- Verification queue + badges
- Disable user
- Feature flag/date
- Analytics queries

### Acceptance

- Approve → profile live → search
- Reject → not public
- Audit row written

### Demo

- Approve a pending creative; feature them; show counts

### Risks

- Admin UI looking like generic SaaS — keep Frame tokens

---

## Sprint 11 — Harden and seed

**Sprint Goal:** A credible marketplace demo with SEO and tests.

### Stories

- Q-001–Q-005
- S-008, A-003, T-002 as capacity allows
- Performance pass

### Tasks

- 12 creatives seed
- Playwright path
- Sitemap, robots, metadata
- LCP work
- Copy sweep

### Acceptance

- Product-level AC in PRD §29
- Seed script documented

### Demo

- End-to-end marketplace story in 8 minutes

### Risks

- Seed image licensing; flaky e2e

---

## Sprint 12 — Launch-readiness buffer

**Sprint Goal:** Fix what Sprint 11 revealed. No new epics.

### Allowed work

- Bugs, a11y, empty states, copy, performance
- Should Haves explicitly pulled by the Product Owner

### Not allowed

- Payments, AI, companies, journal if not already started

### Demo

- Go / no-go for private beta

### Risks

- Hidden scope; treat leftover Must Haves as P0 only

---

## Phase 2+ (not scheduled in detail)

Suggested later sprint themes:

1. PaymentPort + Stripe adapter + deposit
2. Webhooks, balances, refunds
3. Payouts
4. Email completeness + cancellation policies
5. Corporate accounts
6. Featured products
7. Delivery galleries
8. Matching v2

---

## Dependency graph (MVP)

```text
S0 decisions → S1 schema/auth/tokens
  → S2 brand pages
  → S3 search (needs seed + live flag)
  → S4 profile
  → S5–6 creative supply
  → S7 bookings
  → S8 messages (can start after S7 AC)
  → S9 reviews (needs complete)
  → S10 admin (verification can start as soon as S6)
  → S11–12 quality
```

Admin verification (N-001) may run in parallel from Sprint 6 so creatives are not stuck.
