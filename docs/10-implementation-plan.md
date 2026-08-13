# J. Cursor Implementation Plan

**Do not start this plan until Sprint 0 decisions in [12-open-decisions.md](./12-open-decisions.md) are confirmed or explicitly time-boxed with the listed defaults.**

This is the **exact recommended build order**. Each step produces a working increment. Do not skip ahead to bookings before search and profiles exist — the product is visually judged first.

---

## Rules for the implementing agent

1. Read `docs/07-design-system.md` before any UI.
2. Read `docs/05-database-schema.md` before any migration.
3. Never add a payment SDK in Phase 1.
4. Never install a dashboard component kit for public pages.
5. Keep domain logic in `lib/domain`.
6. Label commits by story id (`B-001`, `S-002`).
7. After each step: typecheck. After each epic: run relevant tests.
8. Prefer server components; add `"use client"` only for filters, lightboxes, composers, calendars.
9. Use seed data early (step 6) so UI is never built against empty tables only.

---

## Phase 1 build order

### Step 1 — Repository scaffold
**Stories:** F-001  
Create Next.js App Router app (repo root or `apps/web`). TypeScript strict. Tailwind. ESLint. Prettier. `npm` or `pnpm` — pick one and lock it.

### Step 2 — Design tokens and primitives
**Stories:** D-001, D-002  
`tokens.css`, fonts, Button, Input, Select, Badge, Container, Header, Footer. Dev gallery route. **No feature pages yet.**

### Step 3 — Supabase + schema
**Stories:** F-002  
Migrations for identity, taxonomy, creatives, packages, portfolio, availability, bookings, reviews, messaging, favorites, verification, notifications, audit. RLS skeleton. Seed categories and locations.

### Step 4 — Ports
**Stories:** F-003  
`PaymentPort` noop, `MatchingPort` deterministic, `AnalyticsPort` console, `EmailPort` noop.

### Step 5 — Auth
**Stories:** A-001, A-002, A-004  
Signup/login/reset, trigger for `users` / roles / draft profile, middleware guards, `/studio` and `/create` empty shells.

### Step 6 — Seed creatives (minimal)
**Stories:** Q-003 (partial)  
Script: 4–12 live profiles with images (even solid-colour placeholders first, replace with photography immediately). Without this, search work is fiction.

### Step 7 — Homepage and marketing
**Stories:** P-001, P-002, P-003, P-006  
Hero, search module (GET `/search`), category tiles, how it works, become a creative, legal. Use real photography.

### Step 8 — Search API + UI
**Stories:** S-001, S-002, S-007  
Deterministic ranker. Cards. Filters. Category pages. Public-only `live`.

### Step 9 — Favorites
**Stories:** S-005  
Auth gate. Persist. Heart on card and profile.

### Step 10 — Public profile
**Stories:** R-001, R-002  
Portfolio-first. Packages. Availability month. Sticky CTAs. SEO metadata.

### Step 11 — Creative profile editor
**Stories:** C-001  
All brand fields. Categories. Flags (drone, studio, travel).

### Step 12 — Portfolio manager + storage
**Stories:** C-002  
Signed uploads, collections, reorder, cover, variants or transforms.

### Step 13 — Services, packages, availability
**Stories:** C-003, C-004  
Inclusions. Price minor units. Weekly rules + blocks. Starting price update.

### Step 14 — Submit for review
**Stories:** C-005, C-006  
Minimums. Status change. Completeness on overview.

### Step 15 — Admin verification (thin)
**Stories:** N-001 (thin)  
List pending, approve/reject, set badges, audit. Needed so step 14 is not a dead end.

### Step 16 — Booking domain + request
**Stories:** B-001, B-006  
State machine tests first. Snapshot. Conversation hook. Idempotent create.

### Step 17 — Accept / decline / complete
**Stories:** B-002, B-003  
Creative inbox. System messages. Availability block on accept (Should Have but do it here if cheap).

### Step 18 — Messaging
**Stories:** M-001, M-002, M-004  
Inbox, thread, realtime, unread. Attachments if time (M-003).

### Step 19 — Customer studio
**Stories:** U-001, U-002, U-003  
Bookings, saved, settings.

### Step 20 — Reviews
**Stories:** U-004  
Eligibility. Aggregates. Profile display. “Verified booking”.

### Step 21 — Admin complete
**Stories:** N-002, N-003, N-004, N-007, N-005  
Users, bookings, taxonomy, analytics, feature.

### Step 22 — Extended search + Should Haves
**Stories:** S-003, S-006, R-004, T-001  
Only if Must Haves are solid.

### Step 23 — SEO, performance, e2e, full seed
**Stories:** Q-001–Q-005  
Product AC in PRD §29.

### Step 24 — Buffer
Bugs, a11y, copy, LCP. No new epics.

---

## What to implement in parallel (only if two agents)

| Track A (brand) | Track B (platform) |
| --- | --- |
| Steps 2, 7, 10 | Steps 3, 4, 5, 6 |
| Search UI | Search API |
| Profile UI | DTOs + storage |
| Studio UI | Domain + RLS |

Do not parallelise booking UI and booking domain without a written state machine.

---

## Phase 2 order (later)

1. Expand `booking_status` enum  
2. `payments` / `payouts` tables if not already created  
3. Stripe adapter behind `PaymentPort`  
4. Checkout UX  
5. Webhook worker + outbox  
6. Refunds / cancel policy  
7. Connected accounts / payouts  
8. Email completeness  
9. Companies  
10. Delivery bucket  

## Phase 3 order (later)

1. `pgvector` + embeddings job  
2. `EmbeddingMatcher`  
3. Subscriptions  
4. Mobile client consuming the same API  
5. Contracts / invoicing  

---

## First files an implementer should create

```text
package.json
app/layout.tsx
app/globals.css
styles/tokens.css
lib/domain/booking/state-machine.ts
lib/matching/deterministic.ts
lib/payments/port.ts
supabase/migrations/0001_init.sql
docs/  (already exists)
```

---

## Stop conditions (hand back to a human)

- Brand name or legal entity still unset when deploying publicly
- No licensed images for homepage
- Supabase production project missing
- Any request to “just add Stripe quickly” before booking states are tested
- Design review fails the “looks like a dashboard” test — stop features and fix UI
