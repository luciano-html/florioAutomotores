# Plan de implementación (grill-me)

Decisiones cerradas con Luciano el 14/12/2026, antes de tocar código.

| # | Pregunta | Decisión |
|---|----------|----------|
| D1 | ¿Qué autos entran? | Solo los 8 disponibles de `docs-clonado/CATALOGO-florio.md`. Ningún vendido. |
| D2 | ¿Base clara u oscura? | La misma que Palazzo, con los colores de Florio: v2 clara; v3, v4, portada y ventajas oscuras. v3 sigue como principal. |
| D3 | ¿WhatsApp con 3 vendedores? | La ficha muestra a Agustín, Nicolás y Felipe para elegir. Los botones generales van a Agustín. Sin rotación. |
| D4 | ¿0 KM? | Badge "0 KM" en lugar del kilometraje y filtro "Todos / 0 KM / Usados", aparte de la categoría. |
| D5 | ¿Tipografía? | Cada variante conserva la suya (v2 Hanken Grotesk, v3 IBM Plex, v4 Chivo). Montserrat (OFL, self-hosted) para marca, portada y ventajas. |
| D6 | ¿Variantes? | Las 3 (v2, v3, v4) con la portada para elegir. |
| D7 | ¿Datos faltantes? | Horarios "A confirmar". Zaspe 3556 con coordenada aproximada. Haval sin año visible (2026 interno para ordenar y filtrar). Colores de cada unidad sacados de las fotos. |
| D8 | ¿Remote? | `https://github.com/luciano-html/florioAutomotores.git` (existe, vacío). El push lo hace Luciano. |

## Colores de Florio
- Rojo `#c41a1e`: acción principal.
- Verde `#268a3e`: "Disponible" y WhatsApp.
- Blanco `#ffffff`: fondo de marca.
- Azul del marco, aproximado `#1f3c78` (a confirmar): de él salen los fondos azules oscuros donde Palazzo usaba navy. v3 queda en grafito.
- Texto sobre rojo y verde con contraste AA. El estado nunca depende solo del color.

## Fases
1. **Base:** copiar `F:\Proyectos\PabloPalazzoAutomotores` excluyendo `.git/`, `node_modules/`, `dist/`, `public/vehicles/`, `docs/mockups/capturas/`, `*.tsbuildinfo` y `prompts/plan-implementacion.md` (no pisar este archivo ni `docs-clonado/`). Quitar lo propio de Palazzo (`PROMPT.md`, paso 2). `git init`, rama `main`, `core.fileMode false`, remote. Primer commit: `chore: base clonada de PabloPalazzoAutomotores`.
2. **Datos:** config y 8 unidades; `sellers[]` en la config y `condition: '0km' | 'usado'` en `Vehicle`; ajustar WhatsApp, filtro, cards y ficha.
3. **Marca:** `FlorioEmblem`, `public/florio-emblem.svg`, colores y tipografía.
4. **Textos y docs:** según `PROMPT.md`, paso 3. Barrido de "Palazzo / Santo Tomé" con 0 resultados.
5. **Fotos (hecho, 14/12/2026):** 48 fotos (8 unidades × 6) ya bajadas por el agente a `vehicles/` en la raíz, con Claude in Chrome + `docs-clonado/receptor-fotos.py` (ver lección 1). Después de copiar la base: moverlas a `public/vehicles/`, copiar el script a `scripts/` sin los 3 vendidos (plan B manual), miniaturas y `heroFraming.ts`. La Honda HR-V está en 738 px de ancho, el máximo que tiene Instagram.
   Colores sacados de las fotos: BMW negro · C3 gris plata · Ranger rojo · Haval gris plata · HR-V blanco · A 250 blanco · 208 azul · Corolla rojo con techo negro.
6. **Cierre:** `npm ci && npm run build`, capturas a 375 y 1440 px en `docs/capturas/`, critique de impeccable sobre v3 y resumen con el comando de push.

Un commit por fase. Sin push. No generar imágenes: solo fotos reales de `@florioautomotores`.

## Pendientes con el cliente
- Horarios de atención.
- Ubicación exacta de Monseñor Zaspe 3556.
- Año de la GWM Haval H6 0 KM.
- Confirmar que Agustín recibe las consultas generales.
- Azul exacto del marco del logo.
- El post del Peugeot 208 figura como "Contenido de IA" en Instagram: revisar sus fotos.
