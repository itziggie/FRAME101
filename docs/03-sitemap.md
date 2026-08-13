# C. Sitemap & Information Architecture

**Product:** Frame  
**Priority labels:** Must Have · Should Have · Could Have · Not MVP

---

## 1. Site map (public + authenticated)

```text
/
├── /search
├── /creatives/[slug]
├── /categories
│   └── /categories/[slug]
├── /locations                         [Should Have]
│   └── /locations/[slug]              [Should Have]
├── /how-it-works
├── /pricing                           [Should Have]
├── /about                             [Should Have]
├── /become-a-creative
├── /journal                           [Could Have]
│   └── /journal/[slug]                [Could Have]
├── /login
├── /signup
├── /forgot-password
├── /legal/terms
├── /legal/privacy
├── /legal/cookies
│
├── /studio                            (customer, auth)
│   ├── /studio/bookings
│   │   └── /studio/bookings/[id]
│   ├── /studio/requests               (may alias bookings)
│   ├── /studio/saved
│   ├── /studio/messages
│   │   └── /studio/messages/[id]
│   ├── /studio/reviews
│   ├── /studio/settings
│   └── /studio/payments               [Not MVP]
│
├── /create                            (creative, auth)
│   ├── /create/profile
│   ├── /create/portfolio
│   │   └── /create/portfolio/[collectionId]
│   ├── /create/services
│   ├── /create/packages
│   ├── /create/availability
│   ├── /create/requests
│   │   └── /create/requests/[id]
│   ├── /create/messages
│   ├── /create/reviews
│   ├── /create/analytics              [Could Have]
│   ├── /create/earnings               [Not MVP]
│   └── /create/settings
│
└── /admin                             (admin, auth)
    ├── /admin/users
    ├── /admin/creatives
    ├── /admin/verification
    ├── /admin/bookings
    ├── /admin/reviews                 [Should Have]
    ├── /admin/categories
    ├── /admin/locations
    ├── /admin/analytics
    ├── /admin/payments                [Not MVP]
    ├── /admin/payouts                 [Not MVP]
    └── /admin/disputes                [Not MVP]
```

---

## 2. Navigation

### 2.1 Public header

| Item | Link | Priority |
| --- | --- | --- |
| Logo | `/` | Must Have |
| Find a Creative | `/search` | Must Have |
| Categories (mega or simple) | `/categories` | Must Have |
| How it works | `/how-it-works` | Must Have |
| Become a Creative | `/become-a-creative` | Must Have |
| Log in | `/login` | Must Have |
| Sign up (button) | `/signup` | Must Have |

Journal and About live in footer if not in header. Header stays thin.

### 2.2 Public footer

Columns: Marketplace · For creatives · Company · Legal. Subtle navy, not a link farm.

### 2.3 Customer studio nav

Overview · Bookings · Saved · Messages · Reviews · Settings

### 2.4 Creative studio nav

Overview · Requests · Messages · Profile · Portfolio · Services · Packages · Availability · Reviews · Settings

Earnings hidden until Phase 2.

### 2.5 Admin nav

Overview · Verification · Creatives · Users · Bookings · Reviews · Categories · Locations · Analytics

---

## 3. URL and query conventions

### Search

```text
/search?type=photography|videography|both
      &location=london
      &date=2026-09-14
      &category=weddings
      &min_price=0
      &max_price=200000
      &min_rating=4
      &drone=1
      &studio=1
      &travel=1
      &sort=recommended
      &cursor=...
```

Amounts in **minor units** (pence) in APIs; formatted in UI.

### Slugs

- Creative: unique, stable, renameable with redirect.
- Category / location: controlled vocabulary from admin.

---

## 4. Page inventory with jobs-to-be-done

| Route | User | Job | Priority |
| --- | --- | --- | --- |
| `/` | Guest | Understand Frame; start search | Must Have |
| `/search` | Guest / customer | Compare creatives | Must Have |
| `/creatives/[slug]` | Guest / customer | Trust and choose | Must Have |
| `/categories/[slug]` | Guest | Browse a need | Must Have |
| `/locations/[slug]` | Guest | Browse a city | Should Have |
| `/how-it-works` | Guest | Reduce anxiety | Must Have |
| `/pricing` | Guest / creative | Understand money | Should Have |
| `/about` | Guest | Brand trust | Should Have |
| `/become-a-creative` | Creative prospect | Apply | Must Have |
| `/journal` | Guest | Inspiration / SEO | Could Have |
| `/login` `/signup` | All | Enter | Must Have |
| `/legal/*` | All | Compliance | Must Have |
| `/studio/*` | Customer | Manage hiring | Must Have |
| `/create/*` | Creative | Run supply side | Must Have |
| `/admin/*` | Admin | Operate market | Must Have |

---

## 5. Object model in the IA

```text
Category ──< CreativeProfile >── Location
                │
                ├── PortfolioCollection ──< PortfolioItem
                ├── CreativeService ──< Package ──< PackageInclusion
                ├── AvailabilityRule / Block
                ├── VerificationCheck
                └── Review

Customer + Creative + Package + Date
                │
                └── Booking ── Conversation ──< Message
                         └── Review (after completed)
```

The **booking** is the only object that later grows payments, payouts, disputes, and delivery. Do not invent a parallel “order” or “job” entity.

---

## 6. Responsive IA

Mobile is the default:

- Header: logo, search icon, menu
- Profile CTAs: sticky bottom bar
- Filters: sheet, not a tiny sidebar
- Studio nav: bottom bar (primary 4–5) + more

Desktop:

- Persistent left nav in studios
- Two-column profile (gallery + booking rail)
- Filters beside results

---

## 7. Future IA (do not build)

```text
/companies/[slug]
/companies/[slug]/team
/companies/[slug]/invoices
/app  (native)
/match (AI results)
/deliveries/[bookingId]
```

Reserve names. Do not add stub nav items that 404.
