# Sprint 0 — Foundation Plan

**Goal:** Make Phase 1 implementable without re-litigating strategy.  
**Output:** decisions, environments, imagery plan, and a repo ready for Sprint 1.  
**This sprint does not ship product features.** Planning documents in `/docs` are already the primary artifact.

---

## Sprint Goal

The Product Owner can say: “Build Frame in the order in `10-implementation-plan.md` using these defaults.”

---

## User stories (process)

| ID | Story | Priority |
| --- | --- | --- |
| S0-01 | As the PO, I have a complete PRD and IA | Must Have — **done in this PR** |
| S0-02 | As the PO, I confirm or override open decisions | Must Have |
| S0-03 | As a developer, I know env, package manager, and hosting | Must Have |
| S0-04 | As a designer, I have token values and font files/licenses | Must Have |
| S0-05 | As ops, I know launch city, category list, and supply plan | Must Have |
| S0-06 | As legal, I know we need terms/privacy before public traffic | Should Have |
| S0-07 | As a developer, I have a Supabase project and Vercel project named | Should Have |
| S0-08 | As a designer, I have a hero + category image shot list | Must Have |

---

## Tasks

### Product

- [ ] Review [12-open-decisions.md](./12-open-decisions.md) and fill the decision table
- [ ] Confirm working name **Frame** or replacement
- [ ] Confirm launch geography and currency
- [ ] Confirm commission story (even though unused in MVP)
- [ ] Confirm auto-complete window (N days)
- [ ] Confirm whether video upload is in or out of MVP
- [ ] Write homepage final copy if the PRD examples change

### Design

- [ ] License or commission hero photography (wedding, corporate, real estate, portrait)
- [ ] Choose display font: Fraunces vs Newsreader (default: **Fraunces**)
- [ ] Choose UI font: Geist vs Satoshi vs Inter (default: **Geist**)
- [ ] Produce a one-page moodboard from the design system (optional)
- [ ] Favicon / wordmark sketch (can be typeset “Frame” in serif for MVP)

### Engineering

- [ ] Create Supabase **dev** project (not in this planning PR)
- [ ] Decide package manager (`pnpm` recommended)
- [ ] Decide single app at repo root (recommended) vs `apps/web`
- [ ] List env vars in a future `.env.example` (Sprint 1)
- [ ] Confirm Node version (20 LTS)

### Marketplace ops

- [ ] Pick 1–2 launch cities (default: **London** + **Manchester**)
- [ ] List 20 invite-list creatives
- [ ] Define verification bar (default: email + portfolio quality + real name)

---

## Dependencies

- Founder availability for decisions (blocker)
- Image licenses (blocker for a public homepage, not for schema)

---

## Acceptance criteria

1. Every **Must Decide before Sprint 1** item in the open decisions doc has a value.
2. This `/docs` set is the onboarding pack for implementers.
3. No application feature code has started unless S0-02 is done.
4. Shot list exists with at least: 1 homepage hero, 6 category tiles, 12 profile-quality images for seed.

---

## Definition of Done

- Decisions recorded (comment on the PR or update `12-open-decisions.md`)
- No unresolved “we might use Firebase or Rails” debates
- Sprint 1 can start with Step 1 of the implementation plan

---

## Demo criteria

A 20-minute walkthrough of:

1. Strategy and flywheel
2. Sitemap
3. Profile + booking flow
4. Schema picture
5. Design tokens
6. 12-sprint plan
7. Open decisions needing a yes/no

---

## Risks

| Risk | Mitigation |
| --- | --- |
| Treating planning as permission to build everything | MoSCoW; payments stay Not MVP |
| Unlicensed photography | Budget stock from a premium library or shoot |
| Renaming the product mid-build | Decide Frame vs other **now** |
| Building a dashboard because it’s faster | Design system is normative |

---

## Foundation architecture defaults (if PO is silent)

Use these so Sprint 1 is not blocked. They are also listed in open decisions as **defaults**.

| Topic | Default |
| --- | --- |
| Name | Frame |
| Market | UK, `en-GB`, GBP, `Europe/London` |
| App | Next.js at repo root |
| Backend | Supabase |
| ORM | Drizzle + committed SQL |
| Fonts | Fraunces + Geist |
| Video in MVP | Images required; video Should Have |
| Payments | Port only |
| Analytics | Console + event schema; PostHog later |
| Email | Noop; Resend in Should Have |
| Auto-complete | 7 days |
| Commission (future) | 15% creative-absorbed |
| Package manager | pnpm |
