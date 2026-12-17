# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Vite + React + TypeScript, un solo sitio (`index.html` → `src/app/`), rutas relativas, publicado en Vercel con deploy automático desde GitHub.

## Users

1. **Compradores de 0 KM y usados en Santa Fe capital:** Llegan desde Instagram `@florioautomotores` (hoy tocan uno de los tres `wa.link` de la bio) o buscando la agencia en Google. Quieren ver rápido el stock real, separar 0 KM de usados, filtrar por categoría (`Auto`, `SUV`, `Pick-up`), marca, año o km, recorrer las fotos reales y escribirle por WhatsApp al vendedor que prefieran con la unidad ya escrita.
2. **Equipo comercial de Florio Automotores:** Tres vendedores con WhatsApp propio (Agustín Florio, Nicolás Mendizabal y Felipe Florio) y dos locales (Francia 2025 y Monseñor Zazpe 3556). Necesitan cargar ingresos desde el celular, cambiar estados (`Disponible`, `Reservado`, `Vendido`) en un toque y elegir qué unidades van destacadas.

## Product Purpose

Convertir los tres links de WhatsApp de la bio en un catálogo web propio, rápido y filtrable que muestre el stock real (0 KM y usados) de los dos locales de Santa Fe y derive consultas calificadas a cualquiera de los tres vendedores, con un panel de gestión mobile-first.

## Positioning

En vez de preguntar "¿qué tienen?" por WhatsApp y recibir fotos una por una, el comprador ve el inventario real (0 KM con entrega inmediata, usados, financiación, toma de usados y consignaciones) y abre la conversación con la unidad elegida y el vendedor que quiere.

## Operating Context

- **Escena comercial real:** Concesionaria de 0 KM y usados en Santa Fe capital, ~3.300 seguidores y 440 publicaciones en Instagram, posts con fotos limpias en la calle o en el salón (sin flyer). Logo "FA" con F roja y A verde sobre blanco y marco azul.
- **Locales:** Francia 2025 (coordenada verificada) y Monseñor Zazpe 3556 (coordenada interpolada de OSM, coincide con Google Maps; a confirmar con el cliente).
- **Horarios:** a confirmar con el cliente.
- **Modo demo comercial:** el panel `#admin` queda accesible sin login, con persistencia local (`florio_vehicles_v1`). El pase a producción está en `PRODUCCION.md`.

## Capabilities and Constraints

- **Catálogo público mobile-first:** hero de destacados + catálogo con buscador y filtros (0 KM / usados, categoría, marca, año mínimo, km máximo). Ficha en modal con carrusel y los tres vendedores para elegir.
- **0 KM:** badge "0 KM" en lugar del año y el kilometraje.
- **Locales:** mapa con 2 pines, horarios, los tres WhatsApp e Instagram. Sin teléfono fijo publicado.
- **Panel de gestión (`#admin`):** alta y edición con compresión de fotos (exige al menos una foto real), condición 0 KM o usado, estado en 1 clic, orden de destacados y WhatsApp de las consultas generales.
- **Restricciones de veracidad:** solo fotos reales de `@florioautomotores`, nunca imágenes generadas. Respetar los datos de cada caption y dejar `"Consultar"` cuando el post no publica precio (hoy, ninguno lo publica).

## Brand Commitments

- **Nombre:** **Florio Automotores** (`@florioautomotores`).
- **Propuesta:** *"0 KM · Usados · Consignaciones · Tomamos tu usado · Financiación"*, con entrega inmediata en 0 KM.
- **Identidad visual (del logo y el cartel del local):** rojo Florio `#c41a1e`, verde Florio `#268a3e` (oscurecido a `#1f7a35` cuando lleva texto blanco), azul del marco `#1f3c78` (aproximado) y blanco. Monograma "FA" geométrico. Tipografía Montserrat para la marca.

## Evidence on Hand

- Relevamiento de `https://www.instagram.com/florioautomotores/` del 14/12/2026: bio, 3 vendedores, 2 locales y captions de 8 unidades disponibles (`docs-clonado/BRIEF-florio.md`, `docs-clonado/CATALOGO-florio.md`).
- Coordenadas OSM Nominatim: Francia 2025 (`-31.6507756, -60.7160154`); Monseñor Zazpe 3556 interpolada entre los números 3502 y 3598 (`-31.6538, -60.72184`).
- 48 fotos reales (6 por unidad) en `public/vehicles/`.

## Product Principles

1. **Del perfil de Instagram al WhatsApp con contexto:** cada consulta llega con marca, modelo, año o "0 KM", km y local, al vendedor que eligió el comprador.
2. **Que se reconozca la marca al toque:** el "FA" y sus tres colores, con roles fijos (rojo acción, verde WhatsApp, azul estructura).
3. **Accesible aunque haya rojo y verde:** ningún estado depende solo del color.
4. **Cero fricción operativa:** un ingreso o un cambio a `Vendido` se resuelve en segundos desde el celular.
