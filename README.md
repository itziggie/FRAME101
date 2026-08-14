# Frame

**Find the right creative for your moment.**

A premium marketplace connecting customers with professional photographers and videographers.

## Run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
pnpm test
pnpm typecheck
pnpm build
```

## Demo accounts

Password for all seeded users (local/development only; not shown in the production login UI): `Frame123!`

| Email | Role |
| --- | --- |
| amelia@frame.test | Customer |
| sofia@frame.test | Creative (live wedding photographer) |
| admin@frame.test | Admin |
| newcreative@frame.test | Creative pending review |

## Market

Launch market is **Egypt**. User-facing prices use **EGP** via `lib/config/market.ts` (for example `EGP 2,500`). Payments are **not** collected.

## What is in this MVP

- Public homepage, search, filters, category and location pages
- Portfolio-first creative profiles with packages and reviews
- Booking requests, accept / decline / complete
- Messaging tied to bookings
- Verified reviews after completion
- Customer studio, creative studio, admin verification
- Design system (navy / ice / Fraunces + Geist)
- Abstract payment, email, matching, and analytics ports

Payments are **not** collected. The booking is the system of record; Stripe/Paymob plug in later behind `PaymentPort`.

## Data

The app uses a local JSON store (`data/app-data.json`, created on first run) that matches the schema in `docs/05-database-schema.md`. Postgres DDL for a future Supabase project lives in `supabase/migrations/0001_init.sql`.

Delete `data/app-data.json` to reseed.

## Planning

Product strategy, PRD, schema, and sprint plan: [docs/README.md](./docs/README.md).
