# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Vite + React + TypeScript (heredado del ejemplar palamediAutomotores, rutas relativas y deploy automático en GitHub Pages).

## Users

1. **Compradores de autos usados en Santo Tomé y Gran Santa Fe:** Llegan desde Instagram `@automotores.pablopalazzo` (hoy tocan `wa.me/5493424216936` en la bio) o buscando la agencia en Google. Quieren ver rápido el stock real sin comentar *"Precio?"* en cada post (es el comentario más repetido en el perfil), filtrar por categoría (`Auto`, `SUV`, `Pick-up`, `Utilitario`), marca, año o kilometraje, recorrer las fotos reales y abrir WhatsApp con la unidad exacta ya escrita.
2. **Equipo comercial de Pablo Palazzo Automotores:** Dos locales (Balcarce 1656 y Hernandarias 2144), rotación semanal de unidades y posteos tipo flyer en Instagram. Necesitan cargar ingresos desde el celular, cambiar estados (`Disponible`, `Reservado`, `Vendido`) en un toque y elegir qué unidades van destacadas en portada.

## Product Purpose

Convertir el link de WhatsApp de la bio en un catálogo web propio, rápido y filtrable que muestre el stock real de los dos locales de Santo Tomé y derive consultas calificadas al WhatsApp **342 421-6936**, con un panel de gestión mobile-first.

## Positioning

En vez de un link directo a WhatsApp, donde el cliente pregunta qué hay y el vendedor responde fotos y precios uno por uno, el catálogo muestra el inventario real (usados seleccionados, canjes, financiación con entrega del 50% y consignaciones) y abre conversaciones de WhatsApp con la unidad elegida.

## Operating Context

- **Escena comercial real:** Concesionaria de usados con dos locales en Santo Tomé, Santa Fe (Balcarce 1656 y Hernandarias 2144), ~4.900 seguidores en Instagram, posteos con flyer azul navy + naranja y fotos limpias en el carrusel.
- **Horarios:** Lunes a viernes 09:00–13:00 y 17:00–20:00 · Sábados 09:00–13:00 · Domingos cerrado.
- **Modo demo comercial:** Es una demo para mostrarle al cliente. El Panel de Gestión (`#admin`) queda accesible sin login, con persistencia local (`palazzo_vehicles_v1`). El pase a producción está en `PRODUCCION.md`.

## Capabilities and Constraints

- **Catálogo público mobile-first:** vidriera de destacados + grilla `Destacados de la semana` + `Catálogo completo` con buscador, filtros (categoría, marca, año mínimo, km máximo) y `Ocultar vendidos`. Fichas en modal con carrusel de fotos y CTA a WhatsApp.
- **Locales:** mapa con 2 pines (Balcarce 1656 y Hernandarias 2144), horarios reales, WhatsApp e Instagram. Sin teléfono fijo publicado.
- **Panel de Gestión (`#admin`):** alta y edición con compresión de fotos, estado en 1 clic, orden de destacados y WhatsApp receptor configurable.
- **Restricciones de veracidad:** usar solo fotos reales de `@automotores.pablopalazzo`, y solo las fotos limpias del carrusel (nunca el flyer con texto ni imágenes generadas). Respetar los datos de cada publicación y dejar `"Consultar"` cuando el post no publica precio.

## Brand Commitments

- **Nombre:** **Pablo Palazzo Automotores** (`@automotores.pablopalazzo`).
- **Propuesta:** *"Autos usados · Canjes · Financiación · Consignaciones"*, con entrega del 50% y el resto en cuotas, y tu usado como parte de pago.
- **Identidad visual (sacada del logo y los flyers de Instagram):** azul navy profundo (`#151c62`, `#070b2e`), azul rey del logo (`#1c2680`), **naranja de acento (`#ec8a2c`)** como en las etiquetas de marca y los chips de los flyers, y blanco. Tipografía condensada, ExtraBold e itálica para títulos (aproximada con Barlow Condensed 800 Italic) y logo con líneas de velocidad.

## Evidence on Hand

- Relevamiento de `https://www.instagram.com/automotores.pablopalazzo/` (bio, destacadas `Disponibles`, `Ventas '26`, `Ubicación`, `Horarios` y posts de noviembre y diciembre de 2026).
- Coordenadas OSM Nominatim: Balcarce 1656 (`-31.6778855, -60.7606231`) y Hernandarias 2144 (`-31.6734080, -60.7655156`).
- Fotos limpias por post: se bajan con `scripts/descargar-fotos-ig.js` a `public/vehicles/`.

## Product Principles

1. **Del perfil de Instagram al WhatsApp con contexto:** cada consulta llega con marca, modelo, año, km y local.
2. **Que se reconozca la marca al toque:** el navy, el naranja y la itálica condensada de los flyers tienen que estar presentes desde el primer viewport.
3. **Cero fricción operativa:** un ingreso nuevo o un cambio a `Vendido` se resuelve en segundos desde el celular.
