-- Selmex website: enquiry form storage
-- Run once in Supabase → SQL Editor → New query → paste → Run.

create table if not exists public.enquiries (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 120),
  company     text check (char_length(company) <= 160),
  email       text not null check (char_length(email) <= 200),
  phone       text not null check (char_length(phone) <= 40),
  buyer_type  text check (char_length(buyer_type) <= 80),
  product     text check (char_length(product) <= 120),
  industry    text check (char_length(industry) <= 80),
  country     text check (char_length(country) <= 120),
  quantity    text check (char_length(quantity) <= 120),
  message     text check (char_length(message) <= 3000),
  source_page text check (char_length(source_page) <= 300),
  status      text not null default 'new'   -- new / contacted / quoted / won / lost (for your team)
);

-- if you created the table before the Industry field was added, this adds it (safe to re-run)
alter table public.enquiries add column if not exists industry text check (char_length(industry) <= 80);

-- where the visitor came from (Google, ad campaign tags, referring site) — added Dec 2026 (safe to re-run)
alter table public.enquiries add column if not exists lead_source text check (char_length(lead_source) <= 600);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);

-- Security: the website can ONLY add enquiries. Nobody can read, change or delete them
-- through the public key — you view them in the Supabase dashboard (Table Editor → enquiries).
alter table public.enquiries enable row level security;

drop policy if exists "website can insert enquiries" on public.enquiries;
create policy "website can insert enquiries"
  on public.enquiries for insert
  to anon
  with check (status = 'new');
