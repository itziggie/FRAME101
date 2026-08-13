# E. Database Schema

**Product:** Frame  
**Engine:** PostgreSQL 15+ (Supabase)  
**Conventions:** `uuid` PKs, `timestamptz`, amounts in **integer minor units**, currency ISO-4217, soft deletes only where noted.

This schema is designed so Phase 2 payments and Phase 3 matching do not require a rewrite. Tables marked **[P2]** or **[P3]** may be created empty in Sprint 1 or deferred as migrations — but names and relationships are fixed.

---

## 1. Entity-relationship overview

```text
users 1──* user_roles
users 1──0..1 creative_profiles
users 1──* company_members *──1 companies          [P2]

creative_profiles 1──* creative_services 1──* packages 1──* package_inclusions
creative_profiles 1──* portfolio_collections 1──* portfolio_items
creative_profiles 1──* availability_rules
creative_profiles 1──* availability_blocks
creative_profiles 1──* verification_checks
creative_profiles *──* categories          (creative_category_map)
creative_profiles *──1 locations           (primary)
creative_profiles 1──* creative_locations  (additional / travel bases)

users *──* creative_profiles               (favorites)

bookings *──1 users                        (customer)
bookings *──1 creative_profiles
bookings *──0..1 packages                  (reference; snapshot wins)
bookings 1──* booking_items
bookings 1──* payments                     [P2]
bookings 1──0..1 reviews                   (customer review)
bookings 0..1──0..1 conversations
bookings 1──* disputes                     [P2]

conversations 1──* conversation_participants
conversations 1──* messages 1──* message_attachments

payouts *──1 creative_profiles             [P2]
commission_rules                           (global / scoped)
notifications *──1 users
```

---

## 2. Reasoning

| Decision | Why |
| --- | --- |
| Users ≠ creatives | A photographer can hire someone else. Admin is a role, not a user type table. |
| Profile slug on `creative_profiles` | Public identity is the studio brand, not the auth email. |
| Services above packages | “Wedding photography” vs “Highlight film” are different products. |
| Package snapshot on booking | Price/inclusion edits must not mutate history. |
| Money as `bigint` + `currency` | Avoid floats; prepare for Stripe/Paymob. |
| Verification as rows | Multiple badges, each with evidence and reviewer. |
| Reviews require booking | Trust: no drive-by reviews. |
| Conversation optional booking | Pre-booking messages are allowed. |
| Companies nullable | B2B later without a second booking table. |
| Matching signals as columns / views | Response rate computed; style tags stored; embeddings later. |
| Enums as text + check | Easier evolution than PG enums for some states; use PG enums for closed booking states. |

---

## 3. Tables and fields

### 3.1 Identity

```sql
create table public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  full_name text,
  avatar_url text,
  phone text,
  phone_verified_at timestamptz,
  email_verified_at timestamptz,
  locale text not null default 'en-GB',
  timezone text not null default 'Europe/London',
  status text not null default 'active'
    check (status in ('active', 'disabled', 'deleted')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid not null references public.users (id) on delete cascade,
  role text not null check (role in ('customer', 'creative', 'admin')),
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);
```

### 3.2 Taxonomy and geography

```sql
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  kind text not null default 'both'
    check (kind in ('photography', 'videography', 'both')),
  description text,
  hero_image_url text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.locations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  country_code char(2) not null default 'GB',
  admin_area text,              -- e.g. England, California
  latitude double precision,
  longitude double precision,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index locations_geo_idx on public.locations (country_code, slug);
```

Launch categories (seed):

`weddings`, `engagements`, `corporate-events`, `conferences`, `startup-demo-days`, `brand-events`, `product`, `real-estate`, `social-content`, `portraits`, `short-form-video`, `drone`

### 3.3 Creative brand

```sql
create table public.creative_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users (id) on delete cascade,
  slug text not null unique,
  display_name text not null,
  headline text,                         -- one line specialty
  about text,
  profile_photo_url text,
  hero_media_url text,
  hero_media_type text check (hero_media_type in ('image', 'video')),
  primary_location_id uuid references public.locations (id),
  latitude double precision,
  longitude double precision,
  travel_radius_km int,
  travels boolean not null default true,
  studio_available boolean not null default false,
  drone_available boolean not null default false,
  years_experience int,
  starting_price_amount bigint,          -- denormalised from cheapest live package
  currency char(3) not null default 'GBP',
  response_rate numeric(5,2),            -- 0–100, computed
  avg_response_minutes int,              -- computed
  completed_bookings_count int not null default 0,
  rating_avg numeric(3,2),
  rating_count int not null default 0,
  status text not null default 'draft'
    check (status in ('draft', 'pending_review', 'live', 'paused', 'rejected')),
  published_at timestamptz,
  featured_until timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index creative_profiles_search_idx
  on public.creative_profiles (status, primary_location_id, starting_price_amount);

create index creative_profiles_rating_idx
  on public.creative_profiles (status, rating_avg desc);

create table public.creative_category_map (
  creative_id uuid not null references public.creative_profiles (id) on delete cascade,
  category_id uuid not null references public.categories (id) on delete cascade,
  is_primary boolean not null default false,
  primary key (creative_id, category_id)
);

create table public.creative_style_tags (
  creative_id uuid not null references public.creative_profiles (id) on delete cascade,
  tag text not null,                     -- editorial, documentary, bold, minimal…
  primary key (creative_id, tag)
);

create table public.creative_equipment (
  id uuid primary key default gen_random_uuid(),
  creative_id uuid not null references public.creative_profiles (id) on delete cascade,
  label text not null,
  sort_order int not null default 0
);

create table public.creative_faqs (
  id uuid primary key default gen_random_uuid(),
  creative_id uuid not null references public.creative_profiles (id) on delete cascade,
  question text not null,
  answer text not null,
  sort_order int not null default 0
);
```

### 3.4 Services and packages

```sql
create table public.creative_services (
  id uuid primary key default gen_random_uuid(),
  creative_id uuid not null references public.creative_profiles (id) on delete cascade,
  category_id uuid references public.categories (id),
  name text not null,
  medium text not null check (medium in ('photography', 'videography', 'both')),
  description text,
  is_active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index creative_services_creative_idx on public.creative_services (creative_id);

create table public.packages (
  id uuid primary key default gen_random_uuid(),
  service_id uuid not null references public.creative_services (id) on delete cascade,
  creative_id uuid not null references public.creative_profiles (id) on delete cascade,
  name text not null,
  description text,
  duration_minutes int,
  price_amount bigint not null,
  currency char(3) not null default 'GBP',
  delivery_days int,
  is_active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index packages_creative_price_idx on public.packages (creative_id, is_active, price_amount);

create table public.package_inclusions (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.packages (id) on delete cascade,
  label text not null,
  sort_order int not null default 0
);
```

`starting_price_amount` on the profile is updated by trigger or application when packages change.

### 3.5 Portfolio

```sql
create table public.portfolio_collections (
  id uuid primary key default gen_random_uuid(),
  creative_id uuid not null references public.creative_profiles (id) on delete cascade,
  category_id uuid references public.categories (id),
  title text not null,
  description text,
  cover_item_id uuid,                    -- FK added after items exist
  is_published boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  collection_id uuid not null references public.portfolio_collections (id) on delete cascade,
  creative_id uuid not null references public.creative_profiles (id) on delete cascade,
  media_type text not null check (media_type in ('image', 'video', 'reel')),
  storage_path text not null,
  poster_path text,
  caption text,
  alt_text text,
  width int,
  height int,
  duration_seconds int,
  is_published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index portfolio_items_creative_idx on public.portfolio_items (creative_id, is_published);
```

### 3.6 Availability

```sql
create table public.availability_rules (
  id uuid primary key default gen_random_uuid(),
  creative_id uuid not null references public.creative_profiles (id) on delete cascade,
  weekday smallint not null check (weekday between 0 and 6), -- 0 = Monday
  start_minute smallint not null,        -- minutes from 00:00
  end_minute smallint not null,
  timezone text not null default 'Europe/London'
);

create table public.availability_blocks (
  id uuid primary key default gen_random_uuid(),
  creative_id uuid not null references public.creative_profiles (id) on delete cascade,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  kind text not null check (kind in ('unavailable', 'booked', 'hold')),
  booking_id uuid,                       -- set when kind = booked
  note text
);

create index availability_blocks_range_idx
  on public.availability_blocks (creative_id, starts_at, ends_at);
```

MVP matching: a date is requestable if it is not in an `unavailable`/`booked` block. Weekly rules are advisory (“typically available”). Strict slot collision is Should Have.

### 3.7 Bookings (transactional spine)

```sql
create type public.booking_status as enum (
  'requested',
  'declined',
  'cancelled',
  'accepted',
  'completed'
  -- Phase 2: deposit_due, confirmed, in_progress, delivered, disputed, refunded
);

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.users (id),
  creative_id uuid not null references public.creative_profiles (id),
  company_id uuid,                       -- [P2] FK when companies exist
  conversation_id uuid,
  service_id uuid references public.creative_services (id),
  package_id uuid references public.packages (id),
  status public.booking_status not null default 'requested',
  -- schedule
  scheduled_date date not null,
  start_time time,
  duration_minutes int,
  timezone text not null default 'Europe/London',
  venue_name text,
  venue_address text,
  venue_location_id uuid references public.locations (id),
  requirements text,
  decline_reason text,
  -- money snapshot (nullable in MVP)
  currency char(3) not null default 'GBP',
  package_name_snapshot text not null,
  package_price_amount bigint not null,
  inclusions_snapshot jsonb not null default '[]',
  deposit_amount bigint,
  balance_amount bigint,
  commission_bps int,                    -- e.g. 1500 = 15%
  cancellation_policy_id uuid,
  completed_at timestamptz,
  completed_by uuid,
  auto_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index bookings_customer_idx on public.bookings (customer_id, created_at desc);
create index bookings_creative_idx on public.bookings (creative_id, status, scheduled_date);
create index bookings_status_idx on public.bookings (status, created_at desc);

create table public.booking_items (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings (id) on delete cascade,
  kind text not null default 'package'
    check (kind in ('package', 'addon', 'fee', 'discount')),
  label text not null,
  amount bigint not null,
  currency char(3) not null default 'GBP'
);
```

### 3.8 Payments, payouts, disputes — [P2]

Create in Phase 2, or empty in Sprint 1 if we want stable names:

```sql
create table public.payments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings (id),
  provider text not null,                -- stripe | paymob | …
  provider_ref text,
  kind text not null check (kind in ('deposit', 'balance', 'full', 'refund')),
  status text not null,
  amount bigint not null,
  currency char(3) not null,
  raw_payload jsonb,
  created_at timestamptz not null default now()
);

create unique index payments_provider_ref_idx on public.payments (provider, provider_ref);

create table public.payouts (
  id uuid primary key default gen_random_uuid(),
  creative_id uuid not null references public.creative_profiles (id),
  booking_id uuid references public.bookings (id),
  provider text not null,
  provider_ref text,
  amount bigint not null,
  currency char(3) not null,
  status text not null,
  created_at timestamptz not null default now()
);

create table public.disputes (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings (id),
  opened_by uuid not null references public.users (id),
  reason text not null,
  status text not null default 'open',
  resolution text,
  created_at timestamptz not null default now()
);

create table public.commission_rules (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  bps int not null,                      -- 1500 = 15%
  category_id uuid references public.categories (id),
  starts_at timestamptz,
  ends_at timestamptz,
  is_active boolean not null default true
);

create table public.cancellation_policies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  rules jsonb not null                   -- windows → refund bps
);
```

### 3.9 Reviews

```sql
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null unique references public.bookings (id),
  customer_id uuid not null references public.users (id),
  creative_id uuid not null references public.creative_profiles (id),
  overall smallint not null check (overall between 1 and 5),
  quality smallint not null check (quality between 1 and 5),
  communication smallint not null check (communication between 1 and 5),
  professionalism smallint not null check (professionalism between 1 and 5),
  value smallint not null check (value between 1 and 5),
  punctuality smallint not null check (punctuality between 1 and 5),
  body text not null,
  status text not null default 'published'
    check (status in ('published', 'hidden', 'pending')),
  creative_reply text,
  creative_replied_at timestamptz,
  created_at timestamptz not null default now()
);

create index reviews_creative_idx on public.reviews (creative_id, status, created_at desc);

create table public.review_media (
  id uuid primary key default gen_random_uuid(),
  review_id uuid not null references public.reviews (id) on delete cascade,
  storage_path text not null,
  media_type text not null default 'image'
);
```

Trigger: after published review insert/update, recompute `creative_profiles.rating_avg` and `rating_count`.

### 3.10 Messaging

```sql
create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid unique references public.bookings (id),
  created_at timestamptz not null default now(),
  last_message_at timestamptz
);

create table public.conversation_participants (
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  user_id uuid not null references public.users (id) on delete cascade,
  last_read_at timestamptz,
  primary key (conversation_id, user_id)
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  sender_id uuid references public.users (id),   -- null = system
  kind text not null default 'text'
    check (kind in ('text', 'image', 'document', 'system')),
  body text,
  created_at timestamptz not null default now()
);

create index messages_thread_idx on public.messages (conversation_id, created_at);

create table public.message_attachments (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references public.messages (id) on delete cascade,
  storage_path text not null,
  file_name text,
  mime_type text not null,
  size_bytes int not null
);
```

### 3.11 Favorites, verification, notifications

```sql
create table public.favorites (
  user_id uuid not null references public.users (id) on delete cascade,
  creative_id uuid not null references public.creative_profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, creative_id)
);

create table public.verification_checks (
  id uuid primary key default gen_random_uuid(),
  creative_id uuid not null references public.creative_profiles (id) on delete cascade,
  kind text not null
    check (kind in ('identity', 'portfolio', 'business', 'email', 'phone')),
  status text not null default 'pending'
    check (status in ('pending', 'verified', 'rejected')),
  evidence_path text,                    -- private bucket
  reviewer_id uuid references public.users (id),
  note text,
  decided_at timestamptz,
  created_at timestamptz not null default now(),
  unique (creative_id, kind)
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  type text not null,
  payload jsonb not null default '{}',
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index notifications_user_idx on public.notifications (user_id, created_at desc);
```

### 3.12 Companies — [P2]

```sql
create table public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique,
  billing_email text,
  created_at timestamptz not null default now()
);

create table public.company_members (
  company_id uuid not null references public.companies (id) on delete cascade,
  user_id uuid not null references public.users (id) on delete cascade,
  role text not null check (role in ('owner', 'member', 'billing')),
  primary key (company_id, user_id)
);
```

### 3.13 Matching and audit

```sql
create table public.audit_events (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.users (id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

-- [P3] optional
create table public.creative_embeddings (
  creative_id uuid primary key references public.creative_profiles (id) on delete cascade,
  model text not null,
  embedding vector (1536),               -- pgvector when enabled
  updated_at timestamptz not null default now()
);
```

---

## 4. Booking state machine

```text
requested ──accept──► accepted ──complete──► completed
    │
    ├──decline──► declined
    └──cancel───► cancelled     (customer, only while requested)
```

Invariants (enforce in domain + DB constraints / triggers):

- `package_price_amount` and `package_name_snapshot` are immutable after insert.
- Review insert allowed only if booking.status = `completed`.
- Accept/decline only by the creative’s user.
- Complete only from `accepted` by creative (or system auto-complete).
- One open `requested` booking per customer+creative+date (application unique index recommended):

```sql
create unique index bookings_one_open_request_idx
  on public.bookings (customer_id, creative_id, scheduled_date)
  where status = 'requested';
```

---

## 5. Row Level Security (summary)

| Table | Select | Insert / update |
| --- | --- | --- |
| `creative_profiles` | Live: public. Else: owner, admin | Owner, admin |
| `packages` | If parent profile live or owner | Owner |
| `portfolio_*` | Published + live, or owner | Owner |
| `bookings` | Customer, creative owner, admin | Customer creates; parties update allowed fields |
| `messages` | Participants | Sender participant |
| `verification_checks` | Owner (limited), admin | Admin decide; owner upload evidence |
| `users` | Self, admin; public sees only via profile | Self, admin |
| `favorites` | Owner | Owner |
| `reviews` | Published public; parties; admin | Customer if eligible |
| `audit_events` | Admin | Service role |

Default deny. Service role only on the server.

---

## 6. Search query (deterministic MVP)

Inputs: `medium`, `location_id` or geo radius, `date`, `category_id`, `max_price`, `min_rating`, flags (`drone`, `studio`, `travels`).

```text
FROM creative_profiles p
JOIN creative_category_map m
LEFT JOIN packages pkg (cheapest active)
WHERE p.status = 'live'
  AND (medium matches via services)
  AND (location = X OR distance < radius)
  AND (date not blocked)
  AND (starting_price <= max)
ORDER BY
  featured_until IS NOT NULL DESC,
  rating_avg DESC NULLS LAST,
  response_rate DESC NULLS LAST,
  completed_bookings_count DESC
```

Wrap this in `MatchingPort.rank()` so a later model can re-order the same candidate set.

---

## 7. Indexes checklist

Must exist before launch:

- `creative_profiles (status, primary_location_id)`
- `creative_category_map (category_id, creative_id)`
- `packages (creative_id, is_active, price_amount)`
- `availability_blocks (creative_id, starts_at, ends_at)`
- `bookings (creative_id, status, scheduled_date)`
- `bookings (customer_id, created_at)`
- `messages (conversation_id, created_at)`
- `reviews (creative_id, status)`
- Unique slugs on profiles, categories, locations

---

## 8. Seed data (Sprint 0/1)

- 12 categories
- 3–5 locations (e.g. London, Manchester, Edinburgh)
- 1 admin user
- 12 fictional creatives with packages and images (can be Unsplash-licensed or owned)
- 1 default `commission_rules` row (15%, inactive until P2)
