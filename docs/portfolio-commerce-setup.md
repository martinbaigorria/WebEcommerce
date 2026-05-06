# Portfolio + Catalogos + Shop Setup

Este proyecto quedo preparado con:

- Home tipo portfolio con secciones narrativas
- 3 secciones con destacados y enlace a catalogo
- Pagina de carrito
- Checkout por link de pago (Mercado Pago)
- Admin oculto para carga de productos
- Compresion de imagenes a webp antes de subir
- Integracion cliente con Supabase

## Rutas principales

- `/` portfolio principal
- `/catalogo/herramientas-discapacidad`
- `/catalogo/arte-caballete-mosaico`
- `/catalogo/obras-muralistas`
- `/carrito`
- `/studio-admin-917` panel admin oculto

## Variables de entorno

Copiar `.env.example` a `.env.local` y completar:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Supabase: tabla y bucket

Crear bucket publico llamado `products`.

Crear tabla `products`:

```sql
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  price_ars integer not null,
  payment_link text,
  catalog_slug text not null,
  featured boolean not null default true,
  image_url text not null,
  created_at timestamp with time zone default now()
);
```

## Mercado Pago

El checkout actual usa `POST /api/checkout` para crear preferencia y redirigir al pago.

Variables:

- `NEXT_PUBLIC_MP_PUBLIC_KEY`
- `MP_ACCESS_TOKEN`
- `MP_TEST_USERNAME`
- `MP_TEST_PASSWORD`
- `MP_TEST_USER_ID`

Notas:

- `MP_ACCESS_TOKEN` puede ser `TEST-...` (sandbox) o `APP_USR-...` (produccion).
- El endpoint decide automaticamente el link de pago segun el tipo de token.
- No expongas `MP_ACCESS_TOKEN` en cliente.

Opciones recomendadas:

1. Link fijo por producto en panel admin.
2. Evolucion a checkout dinamico con preferencia API de Mercado Pago en endpoint server.

## Nota

Actualmente los catalogos de la web usan datos locales en `src/data/catalog.ts` para preview inmediata.
Si quieres, en el siguiente paso migro listados y destacados para que lean directo desde Supabase en tiempo real.
