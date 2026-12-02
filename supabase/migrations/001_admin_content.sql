-- MSB admin content tables + RLS (public read published; authenticated full access)

create extension if not exists "pgcrypto";

create table if not exists public.admin_shows (
  id uuid primary key default gen_random_uuid(),
  title text not null default '',
  venue text not null default '',
  city text not null default '',
  show_date date not null,
  ticket_url text,
  sort_order integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_music (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text,
  embed_path text,
  link text,
  height integer not null default 232,
  sort_order integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_merch (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  price_display text not null default '',
  image_url text,
  link text not null default '#merch',
  sort_order integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  subscribed_at timestamptz not null default now()
);

create index if not exists admin_shows_published_sort_idx
  on public.admin_shows (published, sort_order, show_date);
create index if not exists admin_music_published_sort_idx
  on public.admin_music (published, sort_order);
create index if not exists admin_merch_published_sort_idx
  on public.admin_merch (published, sort_order);
create index if not exists newsletter_subscribers_subscribed_at_idx
  on public.newsletter_subscribers (subscribed_at desc);

alter table public.admin_shows enable row level security;
alter table public.admin_music enable row level security;
alter table public.admin_merch enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Public (anon) may read published homepage rows only
drop policy if exists "anon_read_published_shows" on public.admin_shows;
create policy "anon_read_published_shows"
  on public.admin_shows for select to anon
  using (published = true);

drop policy if exists "anon_read_published_music" on public.admin_music;
create policy "anon_read_published_music"
  on public.admin_music for select to anon
  using (published = true);

drop policy if exists "anon_read_published_merch" on public.admin_merch;
create policy "anon_read_published_merch"
  on public.admin_merch for select to anon
  using (published = true);

-- Authenticated admins: full CRUD on content tables (includes unpublished rows)
drop policy if exists "auth_all_shows" on public.admin_shows;
create policy "auth_all_shows"
  on public.admin_shows for all to authenticated
  using (true) with check (true);

drop policy if exists "auth_all_music" on public.admin_music;
create policy "auth_all_music"
  on public.admin_music for all to authenticated
  using (true) with check (true);

drop policy if exists "auth_all_merch" on public.admin_merch;
create policy "auth_all_merch"
  on public.admin_merch for all to authenticated
  using (true) with check (true);

drop policy if exists "auth_read_newsletter" on public.newsletter_subscribers;
create policy "auth_read_newsletter"
  on public.newsletter_subscribers for select to authenticated
  using (true);

drop policy if exists "auth_delete_newsletter" on public.newsletter_subscribers;
create policy "auth_delete_newsletter"
  on public.newsletter_subscribers for delete to authenticated
  using (true);

drop policy if exists "auth_insert_newsletter" on public.newsletter_subscribers;
create policy "auth_insert_newsletter"
  on public.newsletter_subscribers for insert to authenticated
  with check (true);