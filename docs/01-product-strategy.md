# A. Product Strategy

**Product:** Frame (working name)  
**Category:** Premium two-sided marketplace for photographers and videographers  
**Positioning line:** Find the right creative for your moment.

---

## 1. Vision

Frame is the trusted place to discover, compare, and book professional photographers and videographers — with the visual quality of an editorial portfolio site, the booking confidence of Airbnb, and the operational polish of Stripe.

We do not position creatives as cheap freelancers. We help them build **premium personal brands**, and we help customers hire with confidence.

Long-term, Frame becomes the operating system for hiring visual creatives: discovery, trust, communication, booking, payment, delivery, review, and repeat work.

## 2. Problem

### Customers

Hiring a photographer or videographer is high-stakes and poorly served:

- Portfolios are scattered across Instagram, personal sites, and WhatsApp.
- Quality is hard to compare. Price is opaque. Availability is tribal knowledge.
- Trust is informal: a friend’s recommendation, or a leap of faith.
- Booking, deposits, contracts, and file delivery are fragmented.
- Corporate buyers repeat the same search for every event.

### Creatives

Talented photographers and videographers struggle to present themselves as premium businesses:

- Instagram is a feed, not a booking product.
- Generic freelance platforms race to the bottom on price.
- Inquiries arrive without context, budget, or dates.
- Admin (availability, deposits, no-shows, chasing payment) consumes creative time.
- There is no elegant home for a personal brand plus a transactional workflow.

## 3. Solution

A visually driven marketplace where:

1. Customers search by need, place, date, and style.
2. They judge talent from **portfolio-first** profiles.
3. They compare packages with transparent pricing.
4. They request a booking with full context.
5. The creative accepts (or declines) with a professional workflow.
6. Payment, delivery, and review close the loop (payment from Phase 2).

MVP proves the first half of the flywheel: **Discovery → Trust → Communication → Booking request → Review**.  
Phase 2 completes it: **Payment → Delivery → Payout → Repeat**.

## 4. Brand positioning

| Attribute | Frame is | Frame is not |
| --- | --- | --- |
| Category | Luxury creative-services marketplace | Generic freelancer directory |
| Tone | Editorial, calm, confident | Playful startup / neon SaaS |
| Talent | Professionals with a personal brand | Gig workers competing on price |
| Proof | Portfolio, verification, reviews, completed work | Star ratings alone |
| Promise | The right creative for this moment | The cheapest available person |
| Aesthetic | Deep navy, ice, charcoal, photography-led | Corporate blue dashboards |

**Brand idea:** Every important moment deserves the right eye behind the camera.

**Personality:** Refined, precise, warm without being casual, visually fluent.

**Voice:** Short sentences. Concrete language. No hype. No “supercharge your workflow.” Speak like a well-run studio, not a SaaS landing page.

## 5. Strategic pillars

1. **Portfolio first** — imagery is the product, not decoration.
2. **Trust before transaction** — verification, reviews, and clarity precede payment.
3. **Packages over hourly mystery** — customers buy an outcome, not a rate card argument.
4. **Creative brand, not platform brand** — Frame is the room; the creative is the artist.
5. **Local, then expandable** — launch in a tight geography; schema supports more cities and services.
6. **Provider-agnostic money** — commission is the default, not the only model; payments are abstracted.
7. **Deterministic now, intelligent later** — filters first; AI matching as a later layer.

## 6. Target market

### Primary launch assumption

**UK-first, English, GBP.** Wedding, brand, corporate, and real-estate demand is concentrated and high-intent. Pricing examples in the brief use pounds. This is an assumption and must be confirmed (see [12-open-decisions.md](./12-open-decisions.md)).

### Initial demand segments

| Segment | Jobs to be done | Willingness to pay | Repeat potential |
| --- | --- | --- | --- |
| Couples (weddings & engagements) | Find a trusted visual storyteller | High | Low frequency, high referral |
| Startups & scale-ups | Demo days, launches, content | Medium–high | High |
| Corporate / events teams | Conferences, brand events | High | High |
| Real estate firms | Property photography at volume | Medium | Very high |
| Brands & agencies | Campaigns, product, social | High | High |
| Individuals | Portraits, personal content | Medium | Medium |

### Initial supply segments

Photographers and videographers who already charge professional rates, have a portfolio, and want inbound work without looking “cheap.”

Launch categories (Must Have for taxonomy, even if supply is uneven):

- Weddings & engagements
- Corporate events
- Conferences
- Startup / demo days
- Brand events
- Product photography
- Real estate photography
- Social media content
- Portraits
- Short-form video / reels
- Drone photography / videography

## 7. Differentiation

| Competitor pattern | Frame response |
| --- | --- |
| Instagram / word of mouth | Searchable, bookable, reviewable, with packages |
| Bark / Thumbtack lead marketplaces | No lead-spam default; creatives own a premium profile and accept work |
| Fiverr / generic freelance | Editorial design, verification, no race-to-bottom UX |
| Directory sites | Transactional workflow, not a phone-book listing |
| Studio websites | Aggregated discovery + comparison + messaging + booking |

**Unfair advantages to build toward:**

- The best-looking creative profiles on the internet in this category
- Verification that actually means something
- Package transparency
- A booking object that survives from inquiry through payment and review
- Data for later matching (style, reliability, response, repeat rate)

## 8. Marketplace flywheel

```text
More verified creatives with strong portfolios
        ↓
Better discovery and comparison for customers
        ↓
More qualified booking requests
        ↓
Higher accept rate and completed jobs
        ↓
Reviews, proof, and repeat / referral demand
        ↓
More earnings and better creatives join
```

Every MVP feature must attach to at least one spoke. If it does not, it is **Not MVP**.

## 9. Marketplace economics (strategy, not lock-in)

Primary model: **commission on completed / paid bookings**.

Example (illustrative, configurable — not hardcoded):

- Customer pays £1,000
- Platform commission 15%
- Creative net £850

Secondary models the architecture must allow, not implement in MVP:

| Model | When it appears | Notes |
| --- | --- | --- |
| Featured placement | Phase 2 | Paid visibility in search / homepage |
| Premium creative subscription | Phase 3 | Extra tools, insights, badge |
| Lead fees | Optional later | Avoid as default; conflicts with premium brand |
| Corporate plans | Phase 2–3 | Seats, invoicing, preferred roster |
| Sponsored listings | Phase 3 | Clearly labelled |
| Transaction add-ons | Phase 3 | Contracts, rush delivery insurance, etc. |

**Principle:** pricing rules live in data (`commission_rules`, `placement_products`, `plans`), not in UI copy or a single Stripe product.

## 10. Go-to-market (directional)

### Supply first, in a tight radius

A marketplace with empty search results is fatal. Before paid demand:

1. Invite 30–80 verified creatives in 1–2 launch cities.
2. Require a minimum portfolio (e.g. 12 strong images, 1 collection, 2 packages).
3. Manually curate featured profiles for the homepage.

### Then concentrated demand

1. Wedding planners, venue coordinators, startup community managers, real-estate teams.
2. SEO category + location pages (`/weddings/london`).
3. Inspiration / journal content that ranks and converts.

### Brand expression in GTM

Photography-led. No stock-illustration ads. Creatives’ work *is* the campaign.

## 11. Success metrics

### Marketplace health

| Metric | Why it matters | MVP target (directional) |
| --- | --- | --- |
| Search → profile view | Discovery quality | ≥ 40% |
| Profile → request | Trust + package clarity | ≥ 8% |
| Request → accept | Supply quality / fit | ≥ 60% |
| Accept → completed | Ops reliability | Track; payment in P2 |
| Completed → review | Proof creation | ≥ 50% |
| Time-to-first-response | Trust | < 12 hours median |
| Creative activation | Supply depth | Profile + 8 assets + 1 package |

### Quality

- % verified creatives in search
- Average portfolio items per live profile
- Customer NPS / review quality score
- Repeat booking rate (Phase 2+)

### Economics (Phase 2+)

- GMV
- Take rate
- Contribution margin after payment fees
- Creative earnings

## 12. What we will not do in Phase 1

- Collect payments or run payouts
- Build a native mobile app
- Ship AI matching
- Launch company / multi-seat accounts as a first-class product
- Become a general creative marketplace (designers, copywriters, etc.)
- Build a social network, public feed, or Instagram clone
- Auto-generate contracts or invoices
- Deliver final files through the platform (offline / link-based completion is enough)

These are deferred deliberately so the MVP can be a beautiful, working **request-and-book marketplace** rather than a half-built operating system.

## 13. Expansion thesis

After the photography/videography flywheel works in one market:

1. More cities, then more countries / currencies.
2. Adjacent visual services (photo editing, content studios) only when the core loop is healthy.
3. Corporate roster + invoicing as a second product surface.
4. Matching that uses portfolio embeddings and reliability scores.

## 14. Strategic risks

| Risk | Why it matters | Mitigation |
| --- | --- | --- |
| Empty-market problem | No supply → no demand | Curated launch cities; manual onboarding |
| Commoditisation | Looks like Fiverr | Design, verification, no “starting at £20” energy |
| Disintermediation | Parties leave after intro | Phase 2 payments + delivery + repeat value; MVP still useful via messaging + structured requests |
| Trust failure | One bad shoot damages brand | Verification, reviews only from completed bookings |
| Scope explosion | Marketplace + payments + AI + B2B | Strict MoSCoW; this planning set |

## 15. Recommendation

Build Frame as a **premium, UK-first, photography-led marketplace** with:

- Next.js + TypeScript + Tailwind for a distinctive public brand
- Supabase (Postgres, Auth, Storage, Realtime) as the first backend
- An abstract payment port so Stripe or Paymob can be added in Phase 2
- A schema that already knows about companies, payouts, commissions, and matching — without building those products now
