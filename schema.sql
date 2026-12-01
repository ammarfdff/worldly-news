-- Worldly News database schema. Run in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'reader' check (role in ('reader','journalist','editor','admin')),
  preferred_language text not null default 'en' check (preferred_language in ('en','hi','gu')),
  created_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 8 and 160),
  slug text not null unique,
  summary text not null check (char_length(summary) between 20 and 400),
  body text not null check (char_length(body) >= 50),
  category text not null check (category in ('World','Politics','Business','Technology','Science','Climate','Culture','Sports')),
  region text not null check (region in ('Asia','Europe','Africa','Americas','Oceania','Middle East')),
  language text not null default 'en' check (language in ('en','hi','gu')),
  image_url text,
  source_name text not null,
  source_url text not null,
  author_id uuid not null references public.profiles(id),
  status text not null default 'pending' check (status in ('pending','published','rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists articles_public_feed on public.articles(status, created_at desc);
create index if not exists articles_category on public.articles(category, status, created_at desc);

alter table public.profiles enable row level security;
alter table public.articles enable row level security;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name','Reader'))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

create policy "Profiles readable by owner and editorial staff" on public.profiles
for select to authenticated using (
  auth.uid() = id or exists (select 1 from public.profiles p where p.id=auth.uid() and p.role in ('admin','editor'))
);
create policy "Users update own basic profile" on public.profiles
for update to authenticated using (auth.uid()=id) with check (auth.uid()=id and role in ('reader','journalist'));

create policy "Public can read published articles" on public.articles
for select to anon, authenticated using (status='published');
create policy "Authors can read own submissions" on public.articles
for select to authenticated using (author_id=auth.uid());
create policy "Journalists can submit articles" on public.articles
for insert to authenticated with check (
  author_id=auth.uid() and status='pending' and
  exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('journalist','editor','admin'))
);
create policy "Editorial staff can update articles" on public.articles
for update to authenticated using (
  exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('editor','admin'))
) with check (
  exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('editor','admin'))
);

-- IMPORTANT: after creating your own account, promote it using the Supabase SQL editor:
-- update public.profiles set role='admin' where id=(select id from auth.users where email='YOUR_EMAIL');
-- Promote approved contributors to journalist:
-- update public.profiles set role='journalist' where id=(select id from auth.users where email='JOURNALIST_EMAIL');
