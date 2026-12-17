---
name: Florio Automotores
description: Catálogo web de 0 KM y usados para los dos locales de Florio Automotores en Santa Fe capital. Dirección "Parabrisas pintado" (impeccable): asfalto y hormigón, el dato del auto impreso sobre la foto como un rótulo, el rojo del monograma para la acción y el verde para WhatsApp.
colors:
  asphalt: "#202326"
  asphalt-2: "#17191b"
  concrete: "#e9e7e2"
  surface: "#ffffff"
  ink: "#202326"
  muted: "#5d6166"
  line: "#cfccc5"
  line-dark: "#3a3e42"
  on-dark-2: "#b9bcc0"
  florio-red: "#c41a1e"
  florio-red-hover: "#a3151a"
  whatsapp-green: "#1f7a35"
  whatsapp-green-hover: "#186129"
  rotulo-yellow: "#ffd60a"
  amber-text: "#8a5a00"
typography:
  text:
    fontFamily: "'Archivo', system-ui, sans-serif"
    weights: [400, 500, 600, 700, 800]
  data:
    fontFamily: "'Archivo Narrow', 'Archivo', system-ui, sans-serif"
    weights: [600, 700]
rounded:
  base: "6px"
  dialog: "14px"
---

# Design System: Florio Automotores

## Overview

**Dirección: "Parabrisas pintado"** (impeccable, elegida entre las versiones de `docs/mockups/`). En las playas de autos el dato se escribe sobre el vidrio: el año y los km van impresos sobre la foto de cada unidad, en Archivo Narrow, derechos y en mayúsculas, como un rótulo y no como marcador a mano. El resto de la página es asfalto y hormigón, y deja que las fotos reales manden.

Código en `src/app/`: `HeroCarousel.tsx` (destacados), `Catalog.tsx` (filtros y tarjetas), `VehicleSheet.tsx` (ficha), `BranchMap.tsx` (Leaflet), `App.tsx` (secciones y footer), `admin/` (panel). Tokens y botones en `base.css`; secciones en `site.css`. La página `/ventajas` (`ventajas.html`, `src/ventajas/`) usa el mismo `base.css`.

## Colores

- **Asfalto `#202326`**: hero, ¿Cuánto sale? y footer. **Hormigón `#e9e7e2`**: stock, pasos e Instagram.
- **Rojo `#c41a1e`**: acción del sitio ("Ver los 8 autos", "Ver el catálogo") y los pines del mapa. Blanco encima: 5,97:1.
- **Verde `#1f7a35`**: todo lo que abre WhatsApp. Es el verde del logo (`#268a3e`) oscurecido para AA con blanco (5,38:1).
- **Amarillo `#ffd60a`**: solo el rótulo del 0 KM ("0 KM · Entrega inmediata") y los rótulos de los locales sobre el mapa. Siempre sobre asfalto o foto oscurecida, nunca como texto sobre hormigón.
- El foco es amarillo sobre fondos oscuros y tinta sobre hormigón.

### Reglas
- **Nunca solo color.** Cada estado lleva su palabra ("Reservado", "Vendido"; en el panel, ✓ en el estado elegido).
- **El verde es WhatsApp.**
- **El rótulo es un dato, no un adorno:** año y km (o 0 KM), nada más.

## Tipografía

- **Archivo** (400–800) para todo: títulos en 800 con tracking −2 %, texto en 400.
- **Archivo Narrow** (600–700) para los datos impresos: rótulos, año y km del hero, números de pasos, teléfonos y encabezados de tabla.
- Números tabulares en todo el sitio. Fuentes de `@fontsource`.

## Componentes

- **Hero**: foto del destacado a todo ancho con degradé de lectura. Marca y menú arriba a la derecha, título y "Ver los N autos" abajo a la derecha, y abajo a la izquierda la ficha que se desliza (dato, nombre, versión, "Ver ficha", WhatsApp) con los marcadores. Pasa sola cada 5 s; se pausa con el mouse, el foco, el botón de pausa o la ficha abierta. Con movimiento reducido no hay deslizamiento.
- **Tarjeta del stock**: foto 3:4 (4:3 en celular) con el rótulo arriba a la izquierda, nombre, datos y "Consultar". Abre la ficha.
- **Filtros**: buscador, Estado y Tipo como botones con `aria-pressed`, selects de marca, año y km, y "Borrar filtros".
- **¿Cuánto sale?**: la respuesta en grande y las tres formas de pago en filas, cada una con su WhatsApp.
- **Cómo se consulta un auto**: tres pasos numerados en Archivo Narrow rojo; describen lo que el sitio hace.
- **Instagram**: seis fotos que llevan a la publicación real de cada auto.
- **Footer**: mapa Leaflet oscuro (filtro `invert + hue-rotate`) a la izquierda con pines rojos numerados y rótulos amarillos fijos; a la derecha "Dónde estamos", los dos locales con "Cómo llegar", horarios, servicios y los tres vendedores con "Escribir". Franja final con marca, Instagram, WhatsApp general, "Por qué tener catálogo web" y "Panel de gestión".
- **Locales**: las coordenadas salen siempre del código (`src/data/initialVehicles.ts`), no del navegador. Francia 2025 verificada en OSM; Monseñor Zazpe 3556 interpolada entre los números 3502 y 3598 de OSM.

## Do's and Don'ts

### Do
- Usar solo fotos reales de `@florioautomotores`.
- Mantener "Consultar" cuando el post no publica precio.
- Controles de al menos 44 px.
- Escribir la calle como **Zazpe** (OSM y Google Maps); la bio de Instagram dice "M.Zaspe".

### Don't
- Generar imágenes, fondos o autos.
- Inventar datos, condiciones de financiación o promesas.
- Mostrar año o km en una unidad 0 KM.
- Usar letra de marcador o rotada para los rótulos.
- Poner texto blanco sobre el verde del logo `#268a3e`.
