-- SaturnoPixel / Ivan Arte
-- Base de datos inicial para Supabase
-- Ejecutar completo en Supabase SQL Editor

create extension if not exists pgcrypto;

-- -----------------------------------------------------------------------------
-- Helpers
-- -----------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- Profiles (roles para panel admin)
-- -----------------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'viewer' check (role in ('admin', 'editor', 'viewer')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.role = 'admin'
  );
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
before update on public.profiles
for each row
execute function public.set_updated_at();

alter table public.profiles enable row level security;

drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own
on public.profiles
for select
to authenticated
using (id = auth.uid() or public.is_admin());

drop policy if exists profiles_insert_own on public.profiles;
create policy profiles_insert_own
on public.profiles
for insert
to authenticated
with check (id = auth.uid() or public.is_admin());

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own
on public.profiles
for update
to authenticated
using (id = auth.uid() or public.is_admin())
with check (id = auth.uid() or public.is_admin());

-- -----------------------------------------------------------------------------
-- Catalog sections
-- -----------------------------------------------------------------------------

create table if not exists public.catalog_sections (
  slug text primary key check (
    slug in (
      'herramientas-discapacidad',
      'arte-caballete-mosaico',
      'obras-muralistas'
    )
  ),
  title text not null,
  short_title text not null,
  summary text not null,
  about text not null,
  about_extended text,
  hero_image text,
  accent text,
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_catalog_sections_updated_at on public.catalog_sections;
create trigger trg_catalog_sections_updated_at
before update on public.catalog_sections
for each row
execute function public.set_updated_at();

alter table public.catalog_sections enable row level security;

drop policy if exists catalog_sections_public_read on public.catalog_sections;
create policy catalog_sections_public_read
on public.catalog_sections
for select
to anon, authenticated
using (is_active = true);

drop policy if exists catalog_sections_admin_write on public.catalog_sections;
create policy catalog_sections_admin_write
on public.catalog_sections
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- Products
-- -----------------------------------------------------------------------------

create table if not exists public.products (
  id text primary key,
  name text not null,
  description text not null,
  price_ars numeric(12,2) not null check (price_ars >= 0),
  payment_link text,
  catalog_slug text not null references public.catalog_sections(slug) on update cascade,
  featured boolean not null default false,
  image_url text not null,
  is_active boolean not null default true,
  stock integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_products_catalog_slug on public.products(catalog_slug);
create index if not exists idx_products_featured on public.products(featured) where featured = true;
create index if not exists idx_products_is_active on public.products(is_active);

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at
before update on public.products
for each row
execute function public.set_updated_at();

alter table public.products enable row level security;

drop policy if exists products_public_read on public.products;
create policy products_public_read
on public.products
for select
to anon, authenticated
using (is_active = true);

drop policy if exists products_admin_write on public.products;
create policy products_admin_write
on public.products
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- Orders (base para checkout y postventa)
-- -----------------------------------------------------------------------------

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  external_reference text unique,
  mp_preference_id text unique,
  mp_payment_id text unique,
  status text not null default 'pending' check (
    status in ('pending', 'approved', 'rejected', 'cancelled', 'refunded')
  ),
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  notes text,
  currency text not null default 'ARS',
  total_ars numeric(12,2) not null check (total_ars >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_orders_status on public.orders(status);
create index if not exists idx_orders_created_at on public.orders(created_at desc);

drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at
before update on public.orders
for each row
execute function public.set_updated_at();

alter table public.orders enable row level security;

drop policy if exists orders_admin_only on public.orders;
create policy orders_admin_only
on public.orders
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- Order items
-- -----------------------------------------------------------------------------

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text,
  product_title text not null,
  quantity integer not null check (quantity > 0),
  unit_price_ars numeric(12,2) not null check (unit_price_ars >= 0),
  line_total_ars numeric(12,2) not null check (line_total_ars >= 0),
  created_at timestamptz not null default now()
);

create index if not exists idx_order_items_order_id on public.order_items(order_id);

alter table public.order_items enable row level security;

drop policy if exists order_items_admin_only on public.order_items;
create policy order_items_admin_only
on public.order_items
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- Payment events (webhook log)
-- -----------------------------------------------------------------------------

create table if not exists public.payment_events (
  id bigserial primary key,
  provider text not null default 'mercadopago',
  event_type text,
  event_id text,
  payload jsonb not null,
  processed boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_payment_events_provider_event_id
on public.payment_events(provider, event_id);

alter table public.payment_events enable row level security;

drop policy if exists payment_events_admin_only on public.payment_events;
create policy payment_events_admin_only
on public.payment_events
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- Storage bucket: products
-- -----------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'products',
  'products',
  true,
  10485760,
  array['image/webp', 'image/jpeg', 'image/png']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists storage_products_public_read on storage.objects;
create policy storage_products_public_read
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'products');

drop policy if exists storage_products_admin_insert on storage.objects;
create policy storage_products_admin_insert
on storage.objects
for insert
to authenticated
with check (bucket_id = 'products' and public.is_admin());

drop policy if exists storage_products_admin_update on storage.objects;
create policy storage_products_admin_update
on storage.objects
for update
to authenticated
using (bucket_id = 'products' and public.is_admin())
with check (bucket_id = 'products' and public.is_admin());

drop policy if exists storage_products_admin_delete on storage.objects;
create policy storage_products_admin_delete
on storage.objects
for delete
to authenticated
using (bucket_id = 'products' and public.is_admin());

-- -----------------------------------------------------------------------------
-- Seed data: catalog sections
-- -----------------------------------------------------------------------------

insert into public.catalog_sections (
  slug, title, short_title, summary, about, about_extended, hero_image, accent, display_order, is_active
)
values
(
  'herramientas-discapacidad',
  'Herramientas para Personas con Discapacidad',
  'Inclusion y autonomia',
  'Productos practicos para mejorar la accesibilidad en el hogar, el trabajo y espacios educativos.',
  'Esta linea nace desde la necesidad real de acompanar procesos de independencia.',
  'Seleccionamos herramientas que reducen barreras y mejoran la calidad de vida.',
  '/globe.svg',
  '#f59e0b',
  1,
  true
),
(
  'arte-caballete-mosaico',
  'Arte en Caballete y Mosaico',
  'Piezas con textura',
  'Obras originales con tecnica mixta, mosaico y composicion de caballete.',
  'Cada obra combina sensibilidad materica, color y narrativa visual.',
  'Piezas pensadas para espacios que buscan identidad.',
  '/window.svg',
  '#0ea5e9',
  2,
  true
),
(
  'obras-muralistas',
  'Arte y Obras Muralistas',
  'Murales con identidad',
  'Diseno y ejecucion de murales artisticos para fachadas, interiores comerciales y espacios culturales.',
  'Los murales transforman espacios y cuentan historias.',
  'Se trabaja por concepto, boceto y produccion final.',
  '/next.svg',
  '#22c55e',
  3,
  true
)
on conflict (slug) do update
set
  title = excluded.title,
  short_title = excluded.short_title,
  summary = excluded.summary,
  about = excluded.about,
  about_extended = excluded.about_extended,
  hero_image = excluded.hero_image,
  accent = excluded.accent,
  display_order = excluded.display_order,
  is_active = excluded.is_active,
  updated_at = now();

-- -----------------------------------------------------------------------------
-- Seed data: products
-- -----------------------------------------------------------------------------

insert into public.products (
  id, catalog_slug, name, description, price_ars, image_url, featured, payment_link, is_active
)
values
(
  'acc-001',
  'herramientas-discapacidad',
  'Set de agarre ergonomico',
  'Kit de asistencia para utensilios de uso diario con material antideslizante.',
  45900,
  '/file.svg',
  true,
  'https://www.mercadopago.com.ar',
  true
),
(
  'acc-002',
  'herramientas-discapacidad',
  'Tabla sensorial portatil',
  'Superficie modular de estimulacion tactil para terapias y acompanamiento educativo.',
  78200,
  '/globe.svg',
  true,
  'https://www.mercadopago.com.ar',
  true
),
(
  'acc-003',
  'herramientas-discapacidad',
  'Comunicador de pictogramas',
  'Tablero de comunicacion con pictogramas impresos en material resistente.',
  32500,
  '/file.svg',
  false,
  'https://www.mercadopago.com.ar',
  true
),
(
  'acc-004',
  'herramientas-discapacidad',
  'Atril de escritorio ajustable',
  'Soporte inclinado regulable para libros, tablets y materiales de trabajo.',
  56000,
  '/globe.svg',
  false,
  'https://www.mercadopago.com.ar',
  true
),
(
  'art-001',
  'arte-caballete-mosaico',
  'Mosaico Aurora',
  'Obra en mosaico de vidrio y ceramica montada sobre bastidor de madera.',
  165000,
  '/window.svg',
  true,
  'https://www.mercadopago.com.ar',
  true
),
(
  'art-002',
  'arte-caballete-mosaico',
  'Serie Tierra 01',
  'Pintura de caballete en tecnica mixta con textura de relieve.',
  210000,
  '/next.svg',
  true,
  'https://www.mercadopago.com.ar',
  true
),
(
  'art-003',
  'arte-caballete-mosaico',
  'Fragmentos Azules',
  'Mosaico de vidrio de Murano sobre base de madera laqueada.',
  195000,
  '/window.svg',
  false,
  'https://www.mercadopago.com.ar',
  true
),
(
  'art-004',
  'arte-caballete-mosaico',
  'Serie Tierra 02',
  'Acrilico y oleo sobre madera con incrustaciones de arena y tierra natural.',
  225000,
  '/next.svg',
  false,
  'https://www.mercadopago.com.ar',
  true
),
(
  'mur-001',
  'obras-muralistas',
  'Proyecto Mural Comercial',
  'Diseno y ejecucion mural para local comercial.',
  850000,
  '/vercel.svg',
  true,
  'https://www.mercadopago.com.ar',
  true
),
(
  'mur-002',
  'obras-muralistas',
  'Mural Comunidad Viva',
  'Intervencion artistica para espacio comunitario con narrativa participativa.',
  1200000,
  '/file.svg',
  true,
  'https://www.mercadopago.com.ar',
  true
),
(
  'mur-003',
  'obras-muralistas',
  'Mural Escolar Programa Inclusion',
  'Mural tematico para escuelas con enfoque en diversidad e inclusion.',
  680000,
  '/vercel.svg',
  false,
  'https://www.mercadopago.com.ar',
  true
)
on conflict (id) do update
set
  catalog_slug = excluded.catalog_slug,
  name = excluded.name,
  description = excluded.description,
  price_ars = excluded.price_ars,
  image_url = excluded.image_url,
  featured = excluded.featured,
  payment_link = excluded.payment_link,
  is_active = excluded.is_active,
  updated_at = now();

-- -----------------------------------------------------------------------------
-- Paso final manual (obligatorio)
-- -----------------------------------------------------------------------------
-- 1) Crear tu usuario admin en Auth (dashboard) o loguearte una vez.
-- 2) Buscar tu UUID en auth.users.
-- 3) Ejecutar:
--    insert into public.profiles (id, full_name, role)
--    values ('TU-UUID', 'Ivan Admin', 'admin')
--    on conflict (id) do update set role = 'admin', updated_at = now();
