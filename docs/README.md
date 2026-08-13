# Frame — Product Planning Index

Working product name: **Frame**  
Tagline: **Find the right creative for your moment.**  
Repository: `FRAME101`

This folder is the complete planning package for a premium two-sided marketplace connecting customers with professional photographers and videographers. **No application code should be written until the open decisions in [12-open-decisions.md](./12-open-decisions.md) are reviewed.**

## How to read this package

| Order | Document | Deliverable |
| --- | --- | --- |
| 1 | [01-product-strategy.md](./01-product-strategy.md) | A. Product Strategy |
| 2 | [02-prd.md](./02-prd.md) | B. Product Requirements Document |
| 3 | [03-sitemap.md](./03-sitemap.md) | C. Sitemap & information architecture |
| 4 | [04-user-flows.md](./04-user-flows.md) | D. User flows |
| 5 | [05-database-schema.md](./05-database-schema.md) | E. Database schema |
| 6 | [06-technical-architecture.md](./06-technical-architecture.md) | F. Technical architecture |
| 7 | [07-design-system.md](./07-design-system.md) | G. Design system |
| 8 | [08-mvp-backlog.md](./08-mvp-backlog.md) | H. MVP backlog |
| 9 | [09-sprint-plan.md](./09-sprint-plan.md) | I. Sprint plan |
| 10 | [10-implementation-plan.md](./10-implementation-plan.md) | J. Cursor implementation plan |
| 11 | [11-sprint-0-foundation.md](./11-sprint-0-foundation.md) | Sprint 0 / Foundation |
| 12 | [12-open-decisions.md](./12-open-decisions.md) | Assumptions, ambiguities, decisions |

## Product principle

Frame is a **transactional marketplace**, not a photographer directory.

The flywheel every feature must support:

**Discovery → Trust → Communication → Booking → Payment → Delivery → Review → Repeat booking**

## Phase summary

| Phase | Intent | Payments | Status |
| --- | --- | --- | --- |
| **Phase 1 — MVP** | Discover, trust, message, request, accept, review | Designed, not collected | Build next |
| **Phase 2** | Close the money loop | Deposits, balances, payouts | After MVP |
| **Phase 3** | Scale matching, B2B, mobile, automation | Subscriptions, corporate billing | Later |

## MoSCoW legend

Used on every feature in the PRD and backlog:

- **Must Have** — required for Phase 1 MVP
- **Should Have** — important, include if it does not slip the MVP
- **Could Have** — valuable, not required for first launch
- **Not MVP** — Phase 2 or Phase 3 only
