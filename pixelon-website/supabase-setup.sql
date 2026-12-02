create table if not exists public.site_settings (
  id integer primary key check (id = 1),
  progress integer not null default 13 check (progress between 0 and 100),
  status text not null default 'Vo vývoji',
  last_updated text not null default 'Zatiaľ neaktualizované',
  eon_description text not null default 'Experimentálny modulárny AI systém.',
  hero_text text not null default 'Ambícia premieňať nápady na niečo skutočné.'
);
insert into public.site_settings (id) values (1) on conflict (id) do nothing;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.site_settings enable row level security;
alter table public.admin_users enable row level security;

create policy "Public can read site settings"
on public.site_settings for select using (true);

create policy "Only listed admins can update site settings"
on public.site_settings for update
using (exists (select 1 from public.admin_users where user_id = auth.uid()))
with check (exists (select 1 from public.admin_users where user_id = auth.uid()));

create policy "Only listed admins can insert site settings"
on public.site_settings for insert
with check (exists (select 1 from public.admin_users where user_id = auth.uid()));

create policy "Admins can read their own admin record"
on public.admin_users for select
using (user_id = auth.uid());
