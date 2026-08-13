# H. MVP Backlog

**Product:** Frame  
**Format:** user stories with MoSCoW, acceptance criteria, and sprint hints  
**Story IDs** are stable for implementation.

---

## Epic map

| Epic | Priority | Sprint hint |
| --- | --- | --- |
| E0 Foundation | Must Have | 0–1 |
| E1 Design system & shell | Must Have | 1 |
| E2 Auth & roles | Must Have | 1–2 |
| E3 Public brand pages | Must Have | 2 |
| E4 Search | Must Have | 3 |
| E5 Public profile & portfolio | Must Have | 4 |
| E6 Creative onboarding & studio | Must Have | 5–6 |
| E7 Bookings | Must Have | 7 |
| E8 Messaging | Must Have | 8 |
| E9 Reviews & customer studio | Must Have | 9 |
| E10 Admin | Must Have | 10 |
| E11 Quality, SEO, seed | Must Have | 11 |
| E12 Notifications | Should Have | 8–11 |
| E13 Journal | Could Have | 11 or later |
| E14 Payments | Not MVP | Phase 2 |
| E15 Corporate | Not MVP | Phase 2 |
| E16 Matching AI | Not MVP | Phase 3 |

---

## E0 — Foundation

### F-001 Scaffold application
**Must Have**  
As a developer, I have a Next.js + TypeScript + Tailwind app with the agreed folder structure.

**Acceptance**

- App boots locally
- Tokens file exists
- Lint, typecheck, and a trivial test run in CI-ready scripts
- Env example documented

### F-002 Database migrations
**Must Have**  
As a developer, I can apply the Phase 1 schema (including reserved P2 tables or a documented follow-up migration).

**Acceptance**

- All Must Have tables from the schema doc exist
- RLS enabled with default deny + policies for public live profiles
- Seed: categories, locations, admin

### F-003 Ports
**Must Have**  
As a developer, PaymentPort, EmailPort, MatchingPort, and AnalyticsPort exist as interfaces with noop/deterministic implementations.

**Acceptance**

- Booking domain does not import a payment SDK
- `search` calls `MatchingPort.rank`
- Events can be logged to console in dev

---

## E1 — Design system & shell

### D-001 Primitives
**Must Have**  
As a visitor, I see consistent buttons, inputs, badges, and typography on a living `/dev/ui` page (dev-only or Story-less gallery).

**Acceptance**

- Tokens match the design system
- Primary/secondary buttons, inputs, badges, cards
- No default dashboard theme

### D-002 Public layout
**Must Have**  
As a visitor, I have a header, footer, and mobile menu that match the brand.

**Acceptance**

- Transparent header over dark heroes
- Footer IA links
- Keyboard accessible menu

---

## E2 — Auth

### A-001 Sign up / log in
**Must Have**  
As a guest, I can create an account with email and password and choose “I’m hiring” and/or “I offer services”.

**Acceptance**

- Email verification sent
- `users` + `user_roles` rows created
- Creative intent creates a draft profile
- Invalid credentials show a calm error

### A-002 Session & guards
**Must Have**  
As a user, I stay signed in and cannot open studios I am not allowed to use.

**Acceptance**

- `/studio` requires auth
- `/create` requires creative role (or redirects to become-a-creative)
- `/admin` requires admin
- Log out works from header

### A-003 Google OAuth
**Should Have**

### A-004 Password reset
**Must Have**

---

## E3 — Public brand

### P-001 Homepage
**Must Have**  
As a guest, I understand Frame and can search from the hero.

**Acceptance**

- Headline, supporting copy, both CTAs
- Photography hero (not illustration)
- Search module: type, where, when, category
- Featured creatives (or empty curated state)
- Category tiles
- How-it-works strip
- Mobile LCP uses one priority image

### P-002 How it works
**Must Have**

### P-003 Become a creative
**Must Have**

### P-004 About
**Should Have**

### P-005 Pricing page
**Should Have** — explains future commission without live checkout

### P-006 Legal pages
**Must Have** — placeholder counsel-approved later, but routes and sane copy exist

### P-007 Journal
**Could Have**

---

## E4 — Search

### S-001 Results grid
**Must Have**  
As a guest, I see creative cards from my query.

**Acceptance**

- Query params drive results
- Card fields per PRD
- Pagination
- Empty state

### S-002 Core filters
**Must Have** — type, location, date, category

### S-003 Extended filters
**Should Have** — budget, rating, drone, studio, travel

### S-004 Style / experience / delivery / equipment filters
**Could Have**

### S-005 Save from card
**Must Have** — prompts auth if needed; heart state persists

### S-006 Sort
**Should Have** — recommended (matcher), rating, price

### S-007 Category pages
**Must Have** — editorial intro + search

### S-008 Location pages
**Should Have**

---

## E5 — Public profile

### R-001 Profile page
**Must Have**  
As a guest, I can judge a creative from a portfolio-first profile.

**Acceptance**

- Hero, identity, about, portfolio, services, packages, availability month, reviews
- Sticky Request / Message
- 404 for unknown slug
- Only `live` profiles are public

### R-002 Portfolio lightbox
**Must Have** — keyboard, captions, no layout jump

### R-003 Video / reels
**Should Have**

### R-004 Equipment, FAQs, travel, delivery
**Should Have**

### R-005 Similar creatives
**Could Have**

---

## E6 — Creative studio

### C-001 Profile editor
**Must Have** — name, headline, about, photo, hero, location, flags, categories

### C-002 Portfolio manager
**Must Have** — collections, upload, reorder, cover, publish

### C-003 Services & packages
**Must Have** — CRUD, inclusions, price in major units in UI / minor in DB

### C-004 Availability
**Must Have** — weekly hours + date blocks

### C-005 Submit for review
**Must Have** — enforces minimums; status `pending_review`

### C-006 Studio overview
**Must Have** — pending requests, next dates, profile completeness

### C-007 Creative analytics
**Could Have** — views + request count

---

## E7 — Bookings

### B-001 Request booking
**Must Have**  
As a customer, I request a package on a date.

**Acceptance**

- Single-page form
- Snapshot name, price, inclusions
- Status `requested`
- Conversation created/attached
- Email verified required
- Duplicate open request for same date blocked

### B-002 Creative accept / decline
**Must Have** — decline reason required; customer can see status

### B-003 Complete
**Must Have** — creative marks complete; customer prompted to review

### B-004 Customer cancel while requested
**Should Have**

### B-005 Auto-complete after N days
**Should Have**

### B-006 Booking detail
**Must Have** — both parties see snapshot, venue, messages link

---

## E8 — Messaging

### M-001 Inbox & thread
**Must Have** — list, unread, booking context card

### M-002 Send text
**Must Have** — realtime for open thread

### M-003 Attachments
**Should Have** — image + PDF, size limits

### M-004 System messages
**Must Have** — request / accept / decline / complete

---

## E9 — Customer studio & reviews

### U-001 Customer overview
**Must Have**

### U-002 Bookings & saved lists
**Must Have**

### U-003 Settings
**Must Have** — name, avatar, password

### U-004 Submit review
**Must Have** — six dimensions + body; only completed; one per booking

### U-005 Review photos
**Should Have**

### U-006 Creative reply
**Should Have**

---

## E10 — Admin

### N-001 Verification queue
**Must Have** — approve (badges), request changes, reject; audit

### N-002 Users & creatives lists
**Must Have** — disable user

### N-003 Bookings list
**Must Have** — read-only detail

### N-004 Categories & locations CRUD
**Must Have**

### N-005 Feature creative
**Should Have**

### N-006 Review moderation
**Should Have** — hide / restore

### N-007 Analytics
**Must Have** — signups, live creatives, requests, accept rate, reviews

---

## E11 — Quality

### Q-001 SEO metadata & sitemap
**Must Have**

### Q-002 Performance pass
**Must Have** — budgets in PRD

### Q-003 Seed marketplace
**Must Have** — ≥ 12 creatives, images, packages

### Q-004 Playwright path
**Must Have** — request → accept → complete → review

### Q-005 Event tracking wired
**Must Have** — core events fire (vendor may be console)

---

## E12 — Notifications

### T-001 In-app notifications
**Should Have** — request, message, accept, review prompt

### T-002 Transactional email
**Should Have** — same events

### T-003 Push
**Not MVP**

---

## Not MVP (do not pull into Phase 1)

| ID | Story |
| --- | --- |
| X-001 | Checkout, deposit, balance, refunds |
| X-002 | Payouts |
| X-003 | Disputes product |
| X-004 | Company accounts |
| X-005 | AI matching |
| X-006 | Native apps |
| X-007 | Subscriptions |
| X-008 | Hosted delivery galleries |
| X-009 | Automated contracts / invoices |
| X-010 | Phone OTP verification |

---

## Priority counts (Phase 1)

| Priority | Approx. stories |
| --- | --- |
| Must Have | 40 |
| Should Have | 16 |
| Could Have | 6 |
| Not MVP | 10 |

If a sprint slips, cut Should/Could — never hollow out profile, search, booking, or verification.
