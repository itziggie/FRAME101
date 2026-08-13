# F. Technical Architecture

**Product:** Frame  
**Phase 1 stance:** one Next.js application + Supabase. Domain logic in TypeScript, not in the UI.

---

## 1. System context

```text
                    ┌─────────────┐
   Browser ─────────►  Next.js    │
   (RSC + client)   │  Vercel     │
                    └──────┬──────┘
                           │
            ┌──────────────┼──────────────┐
            ▼              ▼              ▼
      Supabase Auth   Postgres+RLS   Storage
            │              │              │
            └──────── Realtime ───────────┘
                           │
                    PaymentPort (noop)
                    EmailPort (noop or Resend)
                    MatchingPort (deterministic)
                    AnalyticsPort
```

No separate API monolith in MVP. Next.js Route Handlers and server functions *are* the application layer.

---

## 2. Frontend

| Choice | Detail |
| --- | --- |
| Framework | Next.js App Router, TypeScript strict |
| Styling | Tailwind + CSS variables from the design tokens |
| Components | In-house. Do **not** drop in a dashboard kit for public pages |
| Images | `next/image`; known aspect boxes; blur hash or ice placeholder |
| Forms | React Hook Form + Zod |
| State | Server components for reads; URL for search; React state for composers |
| Maps | Not required for MVP (typeahead + city list) |

### Route groups

```text
app/
  (public)/          # marketing + search + profiles
  (auth)/            # login, signup
  (customer)/studio/
  (creative)/create/
  (admin)/admin/
  api/
```

Middleware:

1. Refresh Supabase session
2. Protect `/studio`, `/create`, `/admin`
3. Enforce role for `/admin` and `/create` (creative role or pending application)

---

## 3. Backend / domain

Structure by **capability**, not by framework:

```text
lib/domain/booking/     state machine, snapshots, eligibility
lib/domain/search/      filters + MatchingPort
lib/domain/review/      eligibility, aggregates
lib/domain/profile/     go-live rules
lib/domain/messaging/   conversation attach
```

Rules of the road:

- UI never writes booking status directly to Supabase.
- Domain functions take a `Db` and `Clock` (testable).
- Zod schemas are the API contract.

### Suggested ORM

**Drizzle** + SQL migrations in `supabase/migrations` (or Drizzle-generated SQL committed to that folder).

Alternative: Supabase generated types + hand-written SQL. Acceptable if Drizzle is rejected.

---

## 4. API surface

REST-ish JSON. Cookie session. No public API keys in MVP.

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/api/search` | Public | Filtered creatives |
| GET | `/api/creatives/:slug` | Public | Profile DTO |
| GET | `/api/categories` | Public | Taxonomy |
| GET | `/api/locations` | Public | Cities |
| POST | `/api/favorites` | User | Save |
| DELETE | `/api/favorites/:creativeId` | User | Unsave |
| POST | `/api/bookings` | Customer | Request |
| GET | `/api/bookings` | User | List mine |
| GET | `/api/bookings/:id` | Party | Detail |
| POST | `/api/bookings/:id/accept` | Creative | Accept |
| POST | `/api/bookings/:id/decline` | Creative | Decline |
| POST | `/api/bookings/:id/complete` | Creative | Complete |
| POST | `/api/bookings/:id/cancel` | Customer | Cancel if requested |
| GET | `/api/conversations` | User | Inbox |
| GET | `/api/conversations/:id` | Participant | Thread |
| POST | `/api/conversations/:id/messages` | Participant | Send |
| POST | `/api/reviews` | Customer | Create |
| PATCH | `/api/me/profile` | Creative | Update |
| POST | `/api/me/portfolio` | Creative | Multipart / signed upload then confirm |
| GET | `/api/admin/verification` | Admin | Queue |
| POST | `/api/admin/verification/:id` | Admin | Decide |
| GET | `/api/admin/analytics` | Admin | Counts |

Idempotency: `Idempotency-Key` on booking create (Should Have). Unique index is the backstop.

Errors:

```json
{ "code": "BOOKING_NOT_REQUESTED", "message": "This request is no longer pending." }
```

---

## 5. Authentication

```text
Sign up → Supabase Auth user
       → trigger: insert public.users
       → insert user_roles from intent (customer and/or creative)
       → if creative: insert creative_profiles (draft)
```

- Email confirmation before live profile and before first booking.
- Google OAuth: Should Have (same trigger path).
- Admin: invited / seeded. Never a public “register as admin”.
- Session in HTTP-only cookies (`@supabase/ssr`).
- `app_metadata.roles` updated when roles change so middleware does not hit Postgres on every request (or accept a cheap lookup).

---

## 6. Payment architecture (port)

```ts
// Conceptual — implement as noop in MVP

type Money = { amount: bigint; currency: string };

interface PaymentPort {
  createCheckout(input: {
    bookingId: string;
    kind: 'deposit' | 'balance' | 'full';
    money: Money;
    successUrl: string;
    cancelUrl: string;
  }): Promise<{ redirectUrl: string; providerRef: string }>;

  refund(input: { providerRef: string; money?: Money }): Promise<void>;

  parseWebhook(headers: Headers, rawBody: string): Promise<PaymentEvent>;
}

interface PayoutPort {
  ensureRecipient(creativeId: string): Promise<void>;
  payout(input: { creativeId: string; bookingId: string; money: Money }): Promise<void>;
}
```

MVP adapter: `NoopPaymentPort` throws `PAYMENT_NOT_ENABLED`.

Phase 2: `StripePaymentPort`, then `PaymobPaymentPort`. Booking state machine grows; UI still talks only to domain commands (`collectDeposit`).

**Do not** store card data. **Do not** name Stripe in customer-facing MVP copy.

---

## 7. Storage

```text
Client → ask server for signed upload
      → PUT to Storage
      → server confirms, writes portfolio_items, enqueues variant job (or on-the-fly transform)
```

Rules:

- Allow `image/jpeg`, `image/png`, `image/webp`, `image/avif`; video MIME if enabled
- Max image 20 MB; max video 200 MB (tune)
- Strip EXIF on process
- Public URLs only for published live media
- ID documents: private, admin signed download, retention policy (e.g. delete 30 days after decision) — **open decision**

CDN: Supabase’s CDN or Cloudflare in front later. `next/image` remotePatterns allowlist.

---

## 8. Messaging

1. Domain `openConversation({ customerId, creativeId, bookingId? })`
2. Insert message
3. Update `last_message_at`
4. Insert notification
5. Realtime: client subscribes to `messages` filtered by `conversation_id`

Presence is Could Have. Typing indicators are Not MVP.

Attachments: same signed-upload pattern; virus scanning Not MVP; MIME + size is enough.

---

## 9. Admin

- Route group + role middleware
- Uses service-role only inside server actions that re-check `admin`
- Audit every decision
- No production impersonation in MVP

---

## 10. Matching

```ts
interface MatchingPort {
  rank(input: {
    query: SearchQuery;
    candidates: CreativeCard[];
  }): Promise<CreativeCard[]>;
}

class DeterministicMatcher implements MatchingPort {
  // featured → rating → response → completions
}

class EmbeddingMatcher implements MatchingPort { /* P3 */ }
```

Search API always: **filter set → ranker**. UI does not change when the ranker does.

Signals available later: style tags, portfolio embeddings, accept rate, on-time rate, repeat customer rate.

---

## 11. Email and notifications

```ts
interface EmailPort {
  send(template: string, to: string, data: Record<string, unknown>): Promise<void>;
}
```

MVP: in-app `notifications` table + badge. Email templates for request received / accepted are Should Have (Resend).

---

## 12. Environments

| Env | App | Data |
| --- | --- | --- |
| Local | `next dev` | Local Supabase or hosted dev project |
| Preview | Vercel preview | Shared staging Supabase |
| Production | Vercel | Prod Supabase |

Secrets: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, analytics key. Payment keys only in P2.

---

## 13. CI

- Typecheck
- Unit: booking state machine, review eligibility, search filter
- e2e: signup, search, request, accept, review (Playwright against preview or local)
- Lint + format
- No deploy if migrations not applied in the target (documented)

---

## 14. What we are explicitly not choosing for MVP

- GraphQL
- Separate Nest/Go service
- Kafka / queue platform (a simple job table is enough if variants need async)
- Prisma if it fights Supabase migrations (team choice; Drizzle preferred)
- Hard-coded Stripe Connect
- Microfrontends
- React Native

---

## 15. Scalability path

| When | Change |
| --- | --- |
| Slow search | Materialised card view; tighter indexes; cache featured |
| Heavy video | Mux / Cloudflare Stream |
| Many messages | Partition by time; don’t use Realtime for inbox lists |
| Multi-region | Read replicas; still one booking primary |
| App + web | Extract `lib/domain` to a package |
| High GMV | Dedicated payments worker + outbox for webhooks |
