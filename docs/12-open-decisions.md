# Open Decisions, Assumptions, and Ambiguities

**Status:** Must review before implementation (Sprint 0).  
**Rule:** If a Must-Decide item is unanswered at the start of Sprint 1, use the **default** and record that it was a default.

---

## 1. Assumptions already baked into the docs

| ID | Assumption | Impact if wrong |
| --- | --- | --- |
| ASM-01 | Working product name is **Frame** (repo FRAME101) | Rename tokens, copy, slugs, legal |
| ASM-02 | Launch market is **UK**, currency **GBP**, locale **en-GB** | Schema is multi-currency; copy and seed are not |
| ASM-03 | Phase 1 does **not** collect money | Booking UX must not pretend checkout exists |
| ASM-04 | File delivery is **offline** in MVP | Completion is a status, not a gallery |
| ASM-05 | One creative profile per user | Couples/studios with multiple brands need a later model |
| ASM-06 | English-only UI | No i18n framework in MVP |
| ASM-07 | Responsive web only | No React Native |
| ASM-08 | Admin is staff, not self-serve | Seeded admin |
| ASM-09 | Reviews only from completed bookings | No Instagram-import reviews |
| ASM-10 | Commission is configurable data, default 15% later | Do not hardcode in UI |
| ASM-11 | Customers see package prices; creatives will absorb take | Affects `/pricing` copy |
| ASM-12 | Supabase is the first backend | Ports exist if this changes after Phase 1 |
| ASM-13 | Category list is the brief’s 11 verticals (+ engagements split) | Taxonomy seed |
| ASM-14 | Legal copy can ship as draft until counsel reviews | Public beta risk |
| ASM-15 | Seed creatives may be fictional for development | Must be replaced or labelled before a public launch |

---

## 2. Must decide before Sprint 1

| ID | Topic | Options | Default if silent | Owner |
| --- | --- | --- | --- | --- |
| D-01 | Public brand name | Frame / other | **Frame** | Founder |
| D-02 | Launch country & cities | UK London+Manchester / other | **UK, London + Manchester** | Founder |
| D-03 | Display + UI fonts | Fraunces+Geist / Newsreader+Satoshi / other | **Fraunces + Geist** | Design |
| D-04 | Package manager | pnpm / npm | **pnpm** | Eng |
| D-05 | App location | repo root / `apps/web` | **repo root** | Eng |
| D-06 | Supabase org/project | create new / existing | **create new dev project** | Eng |
| D-07 | Video in MVP | required / should / out | **Should Have** (images ship first) | PO |
| D-08 | Analytics vendor | console only / PostHog / Plausible | **console + schema; PostHog when key exists** | PO |
| D-09 | Hero imagery source | owned / commissioned / licensed stock | **must be chosen; blocker for public home** | Design |

---

## 3. Must decide before public beta (Sprint 11–12)

| ID | Topic | Options | Recommendation | Why it can wait |
| --- | --- | --- | --- | --- |
| D-10 | Legal entity & trading name | — | Needed on terms | Counsel |
| D-11 | Terms, privacy, cookies | Draft vs counsel | Counsel before ads | Routes exist |
| D-12 | Auto-complete after complete | 3 / 7 / 14 days | **7** | Code as config |
| D-13 | Customer copy about money | Silent / “payments soon” / off-platform pay | **Silent in UI; help centre if asked** | Avoids lying about Stripe |
| D-14 | Minimum portfolio to submit | 8 / 12 / 16 images | **8** | Config |
| D-15 | Identity document required to approve | yes / no / spot check | **Spot check; portfolio quality required** | Ops |
| D-16 | ID document retention | 7 / 30 / 90 days | **30 after decision** | Security |
| D-17 | Google OAuth | on / off at beta | **On if keys ready** | Should Have |
| D-18 | Transactional email | Resend / other / none | **Resend** | Port |
| D-19 | Public seed vs real creatives | fictional labelled / real only | **Real only in production** | Trust |
| D-20 | Featured creatives | manual only | **Manual** | N-005 |

---

## 4. Must decide before Phase 2 (payments)

| ID | Topic | Options | Recommendation |
| --- | --- | --- | --- |
| D-21 | First payment provider | Stripe / Paymob / other | **Stripe** if UK/card-first; **Paymob** if MENA cards are primary — **confirm geography first** |
| D-22 | Who pays the commission | Creative-absorbed / customer fee / split | **Creative-absorbed 15%** |
| D-23 | Deposit default | 20% / 30% / full / creative-defined | **Creative-defined, platform min 20%** |
| D-24 | Connect vs platform + payout | Stripe Connect / manual payout / Paymob split | Design after D-21 |
| D-25 | When payout fires | On complete / after 7-day hold | **Hold 7 days** |
| D-26 | Cancellation policy | One global / per creative | **One global + creative override later** |
| D-27 | Off-platform payment penalty | Ban / warning / ignore | **Warn in ToS; detect later** |

---

## 5. Ambiguities in the brief (interpreted)

| Topic | Brief | Interpretation | Reopen if… |
| --- | --- | --- | --- |
| Transactional vs no payments in MVP | Both stated | MVP is **request/accept/complete/review**; money is designed, not collected | PO wants checkout in Phase 1 (would slip 3–4 sprints) |
| Photographer vs videographer profiles | Separate pages listed | **One template**, medium as data | We need distinct IA |
| “Both” search type | Listed | Creatives with any matching service | — |
| Engagements vs weddings | Weddings & engagements as one focus | **Two categories**, linked editorially | Merge |
| Blog / inspiration | Listed | **Could Have** journal | SEO is a launch pillar |
| Phone verification | Trust list | **Could Have / Not MVP** | Fraud appears |
| Corporate customers | Planned | Schema hook only | A launch customer is a company |
| Matching | Future AI | Port + deterministic | — |
| Equipment filter | Search filter listed | **Could Have**; equipment is a profile list | Supply is kit-driven (drone already a flag) |
| Delivery time filter | Listed | **Could Have** via `packages.delivery_days` | Customers churn on speed |
| Style filter | Listed | Tags + Could Have filter | Style is the main differentiator in research |
| File receive in customer journey | Core journey includes “Receive files” | **Status + off-platform** in MVP | We must host galleries |

---

## 6. Technical decisions (recommended, confirm)

| ID | Decision | Recommendation | Alternatives | Reversible? |
| --- | --- | --- | --- | --- |
| T-01 | Backend | Supabase | Custom Nest + RDS | Costly after RLS |
| T-02 | ORM | Drizzle + SQL | Raw Supabase client | Yes early |
| T-03 | Payments | Port + noop | None | Yes |
| T-04 | Matching | Port + deterministic | Ad-hoc SQL order | Yes |
| T-05 | Hosting | Vercel | Other Node host | Yes |
| T-06 | Image pipeline | `next/image` + Storage transforms | imgproxy | Yes |
| T-07 | Realtime | Supabase Realtime on thread | Polling 10s | Yes |
| T-08 | Monorepo | No | Turborepo | Yes |
| T-09 | Component kit | In-house | shadcn on admin only | Public pages: no kit |
| T-10 | Tests | Vitest domain + Playwright path | Cypress | Yes |

**T-09 clarification:** shadcn/Radix primitives (accessible dialog, etc.) may be used **if restyled to tokens**. A pre-themed “dashboard” block must not be used.

---

## 7. Product risks that are also decisions

| Risk | Decision needed |
| --- | --- |
| Disintermediation | Accept in MVP; Phase 2 payments are the lock-in. Do we add a visible “book on Frame” value (shared calendar, verification) so MVP is still useful? **Yes — that’s the MVP.** |
| Empty search | Do we hide cities with < 3 creatives? **Recommend yes for location pages.** |
| Price display | Show “From £X” for guests? **Yes.** |
| Unverified creatives in search | **Never.** Only `live` after admin approve. |
| Creatives messaging without a request | **Yes** — conversation without booking is allowed. |

---

## 8. Decision log (fill in Sprint 0)

| ID | Decision | Date | Decided by |
| --- | --- | --- | --- |
| D-01 | | | |
| D-02 | | | |
| D-03 | | | |
| D-04 | | | |
| D-05 | | | |
| D-06 | | | |
| D-07 | | | |
| D-08 | | | |
| D-09 | | | |

When a row is filled, implementation may proceed with that value. Defaults apply to any blank Must-Decide row on the first day of Sprint 1.

---

## 9. Explicit non-goals until someone changes this file

- Building checkout
- Building AI matching
- Building iOS/Android apps
- Opening a general freelance category (design, makeup, etc.)
- Importing Instagram grids as the portfolio
- Multi-vendor studios / teams of photographers
- ChatGPT-style briefing bots
