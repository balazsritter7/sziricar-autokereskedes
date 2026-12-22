-- Sziricar Autókereskedelmi Kft.
-- Járművek, fotók, érdeklődések és admin allowlist.
-- Futtatás: Supabase SQL editor.

create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create table if not exists public.vehicles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  make text not null,
  model text not null,
  year integer not null check (year between 1950 and 2100),
  mileage_km integer not null check (mileage_km >= 0),
  fuel text not null,
  gearbox text not null,
  price_huf integer not null check (price_huf >= 0),
  color text,
  body_type text,
  power_kw integer,
  drivetrain text,
  doors integer,
  description text not null default '',
  published boolean not null default false,
  sold boolean not null default false,
  hide_when_sold boolean not null default false,
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists vehicles_set_updated_at on public.vehicles;
create trigger vehicles_set_updated_at
before update on public.vehicles
for each row execute function public.set_updated_at();

create table if not exists public.vehicle_images (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid not null references public.vehicles (id) on delete cascade,
  storage_path text not null,
  public_url text,
  alt text,
  sort_order integer not null default 0
);

create index if not exists vehicle_images_vehicle_idx on public.vehicle_images (vehicle_id, sort_order);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid references public.vehicles (id) on delete set null,
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  phone text check (phone is null or char_length(phone) <= 40),
  message text not null check (char_length(message) between 10 and 4000),
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists inquiries_status_idx on public.inquiries (status, created_at desc);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

alter table public.vehicles enable row level security;
alter table public.vehicle_images enable row level security;
alter table public.inquiries enable row level security;
alter table public.admin_users enable row level security;

drop policy if exists "public_read_visible_vehicles" on public.vehicles;
create policy "public_read_visible_vehicles" on public.vehicles for select to anon, authenticated
using (published = true and (sold = false or hide_when_sold = false));

drop policy if exists "admin_all_vehicles" on public.vehicles;
create policy "admin_all_vehicles" on public.vehicles for all to authenticated
using (public.is_admin()) with check (public.is_admin());

drop policy if exists "public_read_visible_images" on public.vehicle_images;
create policy "public_read_visible_images" on public.vehicle_images for select to anon, authenticated
using (
  exists (
    select 1 from public.vehicles
    where vehicles.id = vehicle_images.vehicle_id
      and vehicles.published = true
      and (vehicles.sold = false or vehicles.hide_when_sold = false)
  )
);

drop policy if exists "admin_all_vehicle_images" on public.vehicle_images;
create policy "admin_all_vehicle_images" on public.vehicle_images for all to authenticated
using (public.is_admin()) with check (public.is_admin());

drop policy if exists "public_insert_inquiries" on public.inquiries;
create policy "public_insert_inquiries" on public.inquiries for insert to anon, authenticated
with check (status = 'new' and notes is null);

drop policy if exists "admin_all_inquiries" on public.inquiries;
create policy "admin_all_inquiries" on public.inquiries for all to authenticated
using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin_read_own_row" on public.admin_users;
create policy "admin_read_own_row" on public.admin_users for select to authenticated
using (user_id = auth.uid());

grant select on public.vehicles to anon, authenticated;
grant insert, update, delete on public.vehicles to authenticated;
grant select on public.vehicle_images to anon, authenticated;
grant insert, update, delete on public.vehicle_images to authenticated;
grant insert on public.inquiries to anon, authenticated;
grant select, update, delete on public.inquiries to authenticated;
grant select on public.admin_users to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('vehicle-images', 'vehicle-images', true, 8388608, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "public_read_vehicle_image_files" on storage.objects;
create policy "public_read_vehicle_image_files" on storage.objects for select to anon, authenticated
using (bucket_id = 'vehicle-images');

drop policy if exists "admin_insert_vehicle_image_files" on storage.objects;
create policy "admin_insert_vehicle_image_files" on storage.objects for insert to authenticated
with check (bucket_id = 'vehicle-images' and public.is_admin());

drop policy if exists "admin_update_vehicle_image_files" on storage.objects;
create policy "admin_update_vehicle_image_files" on storage.objects for update to authenticated
using (bucket_id = 'vehicle-images' and public.is_admin())
with check (bucket_id = 'vehicle-images' and public.is_admin());

drop policy if exists "admin_delete_vehicle_image_files" on storage.objects;
create policy "admin_delete_vehicle_image_files" on storage.objects for delete to authenticated
using (bucket_id = 'vehicle-images' and public.is_admin());
