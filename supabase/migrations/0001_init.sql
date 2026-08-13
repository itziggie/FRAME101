-- Frame Phase 1 schema (Postgres / Supabase).
-- The running MVP uses a local JSON store with the same entities.
-- Apply this when a Supabase project is provisioned.

create table if not exists public.users (
  id uuid primary key,
  email text not null unique,
  full_name text,
  avatar_url text,
  phone text,
  email_verified_at timestamptz,
  locale text not null default 'en-GB',
  timezone text not null default 'Europe/London',
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_roles (
  user_id uuid not null references public.users (id) on delete cascade,
  role text not null check (role in ('customer', 'creative', 'admin')),
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  kind text not null default 'both',
  description text,
  hero_image_url text,
  sort_order int not null default 0,
  is_active boolean not null default true
);

create table if not exists public.locations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  country_code char(2) not null default 'GB',
  is_active boolean not null default true
);

create table if not exists public.creative_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users (id) on delete cascade,
  slug text not null unique,
  display_name text not null,
  headline text,
  about text,
  profile_photo_url text,
  hero_media_url text,
  primary_location_id uuid references public.locations (id),
  travel_radius_km int,
  travels boolean not null default true,
  studio_available boolean not null default false,
  drone_available boolean not null default false,
  years_experience int,
  starting_price_amount bigint,
  currency char(3) not null default 'GBP',
  completed_bookings_count int not null default 0,
  rating_avg numeric(3,2),
  rating_count int not null default 0,
  status text not null default 'draft',
  featured_until timestamptz,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  creative_id uuid not null references public.creative_profiles (id) on delete cascade,
  name text not null,
  duration_minutes int,
  price_amount bigint not null,
  currency char(3) not null default 'GBP',
  delivery_days int,
  is_active boolean not null default true
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.users (id),
  creative_id uuid not null references public.creative_profiles (id),
  status text not null default 'requested',
  scheduled_date date not null,
  package_name_snapshot text not null,
  package_price_amount bigint not null,
  inclusions_snapshot jsonb not null default '[]',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null unique references public.bookings (id),
  customer_id uuid not null references public.users (id),
  creative_id uuid not null references public.creative_profiles (id),
  overall smallint not null,
  body text not null,
  status text not null default 'published',
  created_at timestamptz not null default now()
);

alter table public.creative_profiles enable row level security;
alter table public.packages enable row level security;
alter table public.bookings enable row level security;
alter table public.reviews enable row level security;

create policy creative_profiles_public_read on public.creative_profiles
  for select using (status = 'live');

create policy packages_public_read on public.packages
  for select using (is_active = true);

create policy reviews_public_read on public.reviews
  for select using (status = 'published');
