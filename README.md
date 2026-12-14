# Florio Automotores · Catálogo web

Catálogo web + panel de gestión para [@florioautomotores](https://www.instagram.com/florioautomotores/) (0 KM y usados, dos locales en Santa Fe capital). Vite + React + TypeScript, con una portada para elegir entre tres propuestas (v2, v3 y v4) y una página de ventajas.

## Primer arranque

```bash
npm ci
npm run dev   # http://127.0.0.1:5174
```

## Páginas

| Página | Qué es |
|---|---|
| `/` | Portada para elegir propuesta |
| `/v3.html` | Ingeniería / tech (principal, grafito) |
| `/v2.html` | Claridad corporativa (blanco) |
| `/v4.html` | Premium geométrico (azul oscuro) |
| `/ventajas.html` | Por qué conviene tener el catálogo web |

En las tres propuestas, `#admin` abre el panel de gestión (sin clave en la demo).

## Fotos de las unidades

Son las fotos reales del carrusel de cada post de Instagram, en `public/vehicles/<id>-<n>.jpg` (ya están en el repo). Para sumar o renovar fotos:

- **Lo hace el agente:** Claude in Chrome abre cada post con tu sesión y manda las fotos a `docs-clonado/receptor-fotos.py`, que las guarda en disco. Ver la lección 1 de las lecciones del clonado, en `docs-clonado/`.
- **A mano (plan B):** en `instagram.com/florioautomotores/`, F12 → Console → `allow pasting` escrito a mano → pegá el contenido de `scripts/descargar-fotos-ig.js` → Enter. Mové los JPG de Descargas a `public/vehicles/`. Con `window.__FA_ONLY = ['honda-hrv-ex-2017']` antes de pegarlo baja una sola unidad.

Después: `node scripts/miniaturas-tarjetas.js` (miniaturas de 540 px para las tarjetas) y, si la unidad va destacada, su encuadre en `src/variants/shared/heroFraming.ts`.

## Capturas

```bash
npm run build && npx vite preview --port 4173 --strictPort
npm run capturas   # en otra terminal → docs/capturas/ (375 y 1440 px)
```

Usa `playwright-core` con el Chrome instalado (no baja navegadores).

## Docs

- `PRODUCT.md` / `DESIGN.md` / `.impeccable/`: producto y design system (los lee impeccable).
- `PRODUCCION.md`: qué cambia al pasar de demo a producción.
- `prompts/plan-implementacion.md`: decisiones del clonado y pendientes con el cliente.
- `docs-clonado/`: brief, catálogo relevado de Instagram y lecciones del clonado.
