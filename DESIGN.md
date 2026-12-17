---
name: Florio Automotores
description: Catálogo web de 0 KM y usados para los dos locales de Florio Automotores en Santa Fe capital. Un solo sitio claro, encabezado por el nombre grande (dirección "playbill" de taste-skill), con los colores del monograma "FA" en roles fijos y un panel de gestión mobile-first.
colors:
  paper: "#f3f5f9"
  surface: "#ffffff"
  ink: "#121826"
  muted: "#4a5468"
  line: "#d3d9e4"
  florio-blue: "#1f3c78"
  blue-soft: "#e3e9f4"
  florio-red: "#c41a1e"
  florio-red-hover: "#a3151a"
  florio-green-logo: "#268a3e"
  whatsapp-green: "#1f7a35"
  whatsapp-green-hover: "#186129"
  amber-text: "#8a5a00"
typography:
  display:
    fontFamily: "'Anybody', system-ui, sans-serif"
    fontWeight: 490
    fontStretch: "75%"
    letterSpacing: "-0.01em"
  text:
    fontFamily: "'Public Sans', system-ui, sans-serif"
  brand:
    fontFamily: "'Montserrat', system-ui, sans-serif"
    fontWeight: 800
rounded:
  base: "10px"
  dialog: "14px"
---

# Design System: Florio Automotores

## Overview

**Dirección: "playbill"** (taste-skill 2.6, `style.mjs place … --media photo`). La portada se arma como un cartel: el nombre de lo que se ofrece en grande ("0 KM y usados en Santa Fe"), la marca en vertical a un costado, y al pie las direcciones, los servicios y la acción. Debajo, el recorrido baja por el lugar: la vereda del local, el auto destacado, el stock, el precio, las formas de pago, los locales y los vendedores.

Todo vive en `src/app/`: `App.tsx` (secciones), `Catalog.tsx` (filtros y tarjetas), `VehicleSheet.tsx` (ficha), `BranchMap.tsx` (Leaflet) y `admin/` (panel y formulario). Los datos y la lógica no cambiaron: `src/data/`, `src/utils/`, `src/app/useCatalog.ts`.

Las grillas de `opening.css` (`.ts-playbill`) y `flow.css` (`.ts-flow > .piece-N`) salen de la skill; `site.css` las ajusta.

## Colores

Fondo `paper` (un azul Florio muy pálido), texto `ink`, superficies blancas para tarjetas de panel, ficha y pie. Los tres colores de la marca tienen un solo rol cada uno:

- **Rojo `#c41a1e`**: acción del sitio ("Ver los 8 autos", "Ver fotos y datos", "Cargar un auto", "Borrar filtros"). Blanco encima: 5,97:1.
- **Verde `#1f7a35`**: todo lo que abre WhatsApp. Es el verde del logo (`#268a3e`) oscurecido para llegar a AA con texto blanco (5,38:1). En el panel también marca "Disponible".
- **Azul `#1f3c78`**: estructura: la marca escrita, el filtro elegido, los pines del mapa, el "¿Cuánto sale?", el foco.
- **Ámbar `#8a5a00`**: solo el texto "Reservado".

### Reglas
- **Nunca solo color.** Cada estado lleva su palabra ("Reservado", "Vendido"; en el panel, ✓ en el estado elegido). Los vendidos además van en gris.
- **El verde es WhatsApp.** Un botón verde siempre abre WhatsApp.
- **Rojo con medida.** Botones y nada más; no cubre fondos.

## Tipografía

- **Anybody** al 75 % de ancho, peso 490: títulos, nombres de autos, encabezados. Condensada para que los nombres largos ("GWM Haval H6 Pro Supreme HEV") entren en dos líneas.
- **Public Sans**: texto, datos, controles. Números tabulares en todo el sitio.
- **Montserrat 800**: solo el nombre "Florio Automotores" junto al emblema.
- Anybody y Public Sans vienen de la skill (OFL, `src/app/fonts/`, con `OFL.txt`); Montserrat de `@fontsource/montserrat`.

## Escala y ritmo

- Título de portada `clamp(2.6rem, 10.5vw, 13rem)`, en dos líneas en escritorio.
- La escala cambia a mitad de página: "¿Cuánto sale?" va enorme y sola, después de la grilla densa del stock.
- Separadores: líneas de 1,5 px en `line`, nunca decorativas: separan filas de una lista.

## Componentes

- **Tarjeta del stock**: un botón entero que abre la ficha. Foto 4:5 (4:3 en celular) con miniatura de 540 px, nombre, "año · km · tipo · caja" (en 0 KM, "0 KM" en lugar de año y km) y precio ("Consultar"). El estado aparece solo si no está disponible.
- **Filtros**: buscador, Estado (Todos · 0 KM · Usados) y Tipo como botones con `aria-pressed`, y selects de marca, año y km. El contador de resultados se anuncia (`aria-live`).
- **Ficha**: `<dialog>` nativo. Fotos con `scroll-snap` y controles "anterior / 2 de 6 / siguiente", datos en `dl`, descripción, puntos clave y los tres vendedores en verde. El mensaje de WhatsApp saluda al vendedor y lleva marca, modelo, versión, año y km y el local. Al cerrar, el foco vuelve a la tarjeta.
- **Locales**: lista numerada que coincide con los pines del mapa, "Cómo llegar" a Google Maps y la nota de horarios a confirmar.
- **Panel `#admin`**: estado en un toque (Disponible / Reservado / Vendido), estrella para destacar, orden de destacados, edición, borrado con confirmación en línea, WhatsApp general y restaurar la demo.

## Do's and Don'ts

### Do
- Usar solo fotos reales de `@florioautomotores`.
- Mantener "Consultar" cuando el post no publica precio.
- Controles de al menos 44 px.
- Revisar con `look.mjs` de taste-skill (`--kind place --full`) después de tocar el layout.

### Don't
- Generar imágenes, fondos o autos.
- Inventar datos, condiciones de financiación o promesas.
- Mostrar año o km en una unidad 0 KM.
- Poner texto blanco sobre el verde del logo `#268a3e`.
- Sumar etiquetas sobre los títulos, badges decorativos, tríos de tarjetas o brillos.
