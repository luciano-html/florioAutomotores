# Guía de Transición: De Demo Comercial a Producción Real — Florio Automotores

Este documento detalla qué decisiones se tomaron para la **demostración comercial en vivo** frente a **Florio Automotores** (`@florioautomotores`, Francia 2025 y Monseñor Zazpe 3556, Santa Fe capital) y qué cambios técnicos corresponden al pasar a la **versión productiva real**.

---

## 1. Resumen comparativo (Demo vs. Producción)

| Módulo | Comportamiento actual en la Demo | Arquitectura obligatoria en Producción |
| :--- | :--- | :--- |
| **Acceso al Panel de Gestión** | Abierto en 1 clic (`Panel Gestión` / `#admin`) sin usuario ni contraseña para probar altas y cambios de estado sin fricción durante la demostración. | Ruta `/admin` protegida por autenticación real (correo + contraseña con **Supabase Auth**), sesiones JWT y bloqueo ante intentos fallidos. |
| **Base de Datos de Vehículos** | Persistencia local en el navegador (`localStorage` bajo `florio_vehicles_v1`) con botón `"Restaurar stock original de Instagram"`. | Base de datos **PostgreSQL** en la nube (**Supabase**) sincronizada en tiempo real para todos los visitantes y dispositivos. |
| **Seguridad de Escritura** | Validación de formulario en cliente. | **Row-Level Security (RLS)** y validación en servidor: lectura pública (`SELECT`) para el catálogo; `INSERT`, `UPDATE` y `DELETE` restringidos a usuarios autenticados. |
| **Carga de Fotografías** | Compresión instantánea en cliente (`<canvas>` JPEG) guardada localmente para demostrar la subida desde el celular en menos de 1 minuto. | Subida directa al bucket público **Supabase Storage** (`vehicle-photos`) o **Cloudflare R2** con optimización automática WebP/AVIF. |
| **WhatsApp de los vendedores** | Los tres vendedores reales (Agustín `342 522-6141`, Nicolás `342 540-4082`, Felipe `342 567-7154`) en la ficha de cada unidad; las consultas generales van a Agustín (a confirmar) y se pueden cambiar desde `#admin`. | Tabla `sellers` en base de datos (nombre, teléfono, activo, orden), editable únicamente bajo sesión autenticada. |
| **Fotografías del Stock Inicial** | Fotos reales de las publicaciones de `@florioautomotores` (6 por unidad), servidas desde `public/vehicles/`. | Migración de las fotografías iniciales y nuevas cargas al bucket CDN en la nube. |

---

## 2. Esquema PostgreSQL sugerido para Producción

```sql
create table public.vehicles (
  id uuid primary key default gen_random_uuid(),
  brand text not null,
  model text not null,
  version text not null,
  category text not null check (category in ('Auto', 'SUV', 'Pick-up', 'Utilitario')),
  condition text not null default 'usado' check (condition in ('0km', 'usado')),
  year smallint not null check (year between 1980 and 2035),
  km integer not null check (km >= 0),
  price_mode text not null default 'consultar' check (price_mode in ('consultar', 'monto', 'anticipo')),
  currency text not null default 'ARS' check (currency in ('USD', 'ARS')),
  price_amount bigint,
  price_note text,
  status text not null default 'disponible' check (status in ('disponible', 'reservado', 'vendido')),
  featured_rank smallint,
  transmission text not null default 'Manual',
  fuel text not null default 'Nafta',
  color text not null default '',
  description text not null default '',
  highlights text[] not null default '{}',
  images text[] not null default '{}',
  location text,
  instagram_post_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.vehicles enable row level security;

create policy "Lectura pública de vehículos"
  on public.vehicles for select
  using (true);

create policy "Gestión exclusiva administradores"
  on public.vehicles for all
  to authenticated
  using (true)
  with check (true);
```

---

## 3. Dominio e integración comercial

1. Registrar `florioautomotores.com.ar` en **NIC Argentina** a nombre de la agencia (CUIT del titular).
2. Apuntar DNS hacia **Vercel** o **Cloudflare Pages** con SSL automático.
3. Sumar la web propia a la biografía de `@florioautomotores` (junto a los tres `wa.link`) y vincularla a las fichas de **Google Business Profile** de Francia 2025 y Monseñor Zazpe 3556, Santa Fe.

## 4. Pendientes con el cliente antes de producción

- Horarios de atención.
- Ubicación exacta de Monseñor Zazpe 3556.
- Año de la GWM Haval H6 0 KM.
- Qué vendedor recibe las consultas generales.
- Azul exacto del marco del logo.
- El post del Peugeot 208 figura como "Contenido de IA" en Instagram.
