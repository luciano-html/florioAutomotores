---
name: Florio Automotores
description: Catálogo web de 0 KM y usados para los dos locales de Florio Automotores en Santa Fe capital, con los colores del monograma "FA" (rojo, verde y azul sobre blanco), tres propuestas visuales y un gestor de stock mobile-first.
colors:
  florio-red: "#c41a1e"
  florio-red-hover: "#a51418"
  florio-red-text-on-dark: "#ff8a8a"
  florio-green: "#268a3e"
  whatsapp-green: "#1f7a35"
  whatsapp-green-hover: "#19672c"
  florio-blue: "#1f3c78"
  white: "#ffffff"
  amber: "#eab308"
  amber-ink: "#120d02"
  asphalt: "#0b152a"
  bay: "#102142"
  steel: "#18305f"
  border: "#25417a"
  border-strong: "#3d5fa3"
  ink-secondary: "#cdd9f2"
  ink-muted: "#a0b2d6"
typography:
  brand:
    fontFamily: "'Montserrat', system-ui, sans-serif"
    fontWeight: 800
  v2:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
  v3:
    fontFamily: "'IBM Plex Sans Condensed', 'Arial Narrow', sans-serif"
    numerals: "'IBM Plex Mono', ui-monospace, monospace"
  v4:
    fontFamily: "'Chivo', 'Arial Black', sans-serif"
rounded:
  sharp: "0px"
  chamfer: "2px"
---

# Design System: Florio Automotores

## Overview

**North star: "El cartel del local, hecho vidriera".** Florio se presenta con un monograma "FA" de F roja y A verde sobre blanco con un marco azul fino, y un cartel con "FLORIO" en rojo sobre una franja verde. El catálogo toma esos tres colores y los usa con roles fijos: rojo para la acción principal, verde para WhatsApp y "Disponible", azul para la estructura.

La demo tiene una portada (`index.html`) para elegir entre tres propuestas que comparten datos y componentes (`src/variants/shared/`) y cambian solo la piel:

| Propuesta | Archivo | Base | Tipografía |
|---|---|---|---|
| Ingeniería / tech (principal) | `v3.html` | Grafito `#14161a`, estructura en azul Florio `#1f3c78` (texto sobre grafito `#a9bde3`) | IBM Plex Sans Condensed + Plex Mono |
| Claridad corporativa | `v2.html` | Blanco, como el logo | Hanken Grotesk |
| Premium geométrico | `v4.html` | Azul oscuro derivado del marco | Chivo |

La portada, `ventajas.html`, el mapa de locales, la ficha y el panel `#admin` usan **Montserrat** (geométrica y bold, cercana al "FA") sobre la base azul oscura.

## Colores

- **Rojo Florio `#c41a1e`**: acción principal (botones "Ver propuesta", "Conocé más" al pasar el mouse, badge "0 KM", focos). Texto encima: blanco (5,97:1, AA).
- **Rojo para texto sobre oscuro `#ff8a8a`** (`--vx-accent-text`): marcas del hero en v4, la cifra del bloque de financiación y hovers del menú lateral. El rojo de marca no pasa AA como texto sobre fondo oscuro.
- **Verde WhatsApp `#1f7a35`** (`--vx-wa`, `--color-wa`): botones de WhatsApp, vendedores de la ficha y el mapa, y badge "Disponible". Es el verde del logo (`#268a3e`) oscurecido, porque con texto blanco el original da 4,39:1 y no llega a AA. Texto encima: blanco (5,38:1).
- **Azul Florio `#1f3c78`** (`--vx-brand` en v2 y v4): estructura, chips activos, bordes. Es aproximado: falta la muestra exacta del marco del logo. Los fondos oscuros salen de este azul (`#0b152a`, `#102142`, `#18305f`; en v4 `#0a101c` y `#112243`).
- **Ámbar `#eab308`**: solo para el estado "Reservado".

### Reglas
- **Nunca solo color.** Rojo y verde juntos fallan para daltónicos: todo estado lleva texto ("0 KM", "Disponible", "Reservado", "Vendido") y, en la ficha, ícono.
- **Rojo con medida.** El rojo no cubre fondos grandes. Es acción o sello.
- **El verde es WhatsApp.** Cualquier botón verde abre WhatsApp.

## Tipografía

- Montserrat (OFL, self-hosted con `@fontsource/montserrat`, pesos 400–800) para la marca y las páginas compartidas. Títulos en mayúscula y sin itálica.
- Cada propuesta conserva su familia (`src/variants/v*/main.tsx`).
- Años, km, precios y contadores usan `.tabular`.

## Emblema

`FlorioEmblem` (`src/components/Icons.tsx`) y `public/florio-emblem.svg`: F roja y A verde dibujadas con polígonos simples (cortes en diagonal, contraforma de la A con `evenodd`) dentro de un cuadrado blanco con marco azul. Es una versión geométrica, no un calco del logo.

## Componentes clave

- **Tarjeta (`VariantCard`)**: foto 4:5 recortada, badge "0 KM" en rojo o estado no disponible, datos en `dl`. En 0 KM no se muestran año ni km. El botón verde "Consultar" no va a un número fijo: abre la ficha en la elección de vendedor, con foco en el primero. Datos: Año, Km y Caja (en 0 KM, una sola fila "Condición: 0 KM"); el local aparece solo si el stock está en más de un local. Sin precio publicado se lee "Precio a consultar" en texto discreto, para no competir con el botón.
- **Filtro 0 KM / Usados**: radios "Todos · 0 KM · Usados" antes de la categoría. El menú lateral cuenta unidades de cada uno. En celular (≤720 px) solo quedan a la vista el buscador y 0 KM / Usados; categoría, marca, año y km se abren con "Más filtros" (con contador de filtros activos), para que el primer auto entre en pantalla.
- **Ficha (`VehicleModal`)**: carrusel con `scroll-snap`, badges de estado y "0 KM", datos, y un bloque **"Consultá por WhatsApp con el vendedor que prefieras"** con los tres vendedores (nombre + número), justo debajo del precio y antes de los datos. El mensaje saluda al vendedor por su nombre.
- **Hero**: destacados por `featuredRank`, encuadre por unidad en `heroFraming.ts` (las fotos de Instagram son verticales). "Conocé más" es la acción principal: rojo Florio con texto blanco en las tres propuestas.
- **Financiación**: título, texto y "Consultá tu financiación"; "Tomamos tu usado" y "Consignaciones" como acciones verdes de WhatsApp. Sin cifra gigante.
- **Locales (`ShowroomMap`)**: mapa Leaflet con 2 pines, horarios ("a confirmar") y los tres vendedores en verde. Toma la tipografía, las mayúsculas y el ancho de cada propuesta.
- **Barra**: los ítems que abren el menú lateral llevan flecha (Catálogo, Marcas, Contacto); los que bajan a una sección no (Financiación y Canje, Locales). El lugar se llama siempre "local".
- **Sin resultados**: "Limpiar filtros" y "Avisame si ingresa" (WhatsApp).
- **Selector de propuestas** (solo demo): se esconde al bajar y vuelve al subir.

## Do's and Don'ts

### Do
- Usar solo fotos reales de `@florioautomotores`. En Florio la primera foto del carrusel ya es limpia.
- Mantener "Consultar" cuando el post no publica precio.
- Controles de al menos 44 px.
- Revisar contraste AA cada vez que se toca un color de acción.

### Don't
- Generar imágenes, fondos o autos (ni IA, ni SVG, ni upscaling).
- Usar rojo o verde como única señal de estado.
- Mostrar año o km en una unidad 0 KM.
- Poner texto blanco sobre el verde del logo `#268a3e` (usar `#1f7a35`).
