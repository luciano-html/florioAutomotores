# Florio Automotores · Catálogo web

Catálogo web + panel de gestión para [@florioautomotores](https://www.instagram.com/florioautomotores/) (0 KM y usados, dos locales en Santa Fe capital). Vite + React + TypeScript, un solo sitio. Publicado en https://florio-automotores.vercel.app: cada push a `main` se despliega solo en Vercel.

## Primer arranque

```bash
npm ci
npm run dev   # http://127.0.0.1:5174
```

## Sitio

Dos páginas:

| Página | Qué es |
|---|---|
| `/` (`index.html` → `src/app/`) | El catálogo: hero con los destacados, stock con filtros, precio y formas de pago, cómo se consulta, Instagram y footer con el mapa de los dos locales y los vendedores |
| `/ventajas` (`ventajas.html`) | Por qué conviene tener el catálogo web |

`#admin` (o "Panel de gestión" en el pie) abre el panel de gestión, sin clave en la demo. Los cambios se guardan en el navegador.

El diseño es la dirección "Parabrisas pintado" de impeccable; el sistema está en `DESIGN.md` y los mockups en `docs/mockups/`.

## Fotos de las unidades

Son las fotos reales del carrusel de cada post de Instagram, en `public/vehicles/<id>-<n>.jpg` (ya están en el repo). Para sumar o renovar fotos:

- **Lo hace el agente:** Claude in Chrome abre cada post con tu sesión y manda las fotos a `docs-clonado/receptor-fotos.py`, que las guarda en disco. Ver la lección 1 de las lecciones del clonado, en `docs-clonado/`.
- **A mano (plan B):** en `instagram.com/florioautomotores/`, F12 → Console → `allow pasting` escrito a mano → pegá el contenido de `scripts/descargar-fotos-ig.js` → Enter. Mové los JPG de Descargas a `public/vehicles/`. Con `window.__FA_ONLY = ['honda-hrv-ex-2017']` antes de pegarlo baja una sola unidad.

Después: `node scripts/miniaturas-tarjetas.js` (miniaturas de 540 px para las tarjetas).

## Capturas

```bash
npm run build && npm run preview   # http://127.0.0.1:4174
npm run capturas   # en otra terminal → docs/capturas/ (sitio, ficha y panel en 375 y 1440 px)
```

Usa `playwright-core` con el Chrome instalado (no baja navegadores).

## Docs

- `PRODUCT.md` / `DESIGN.md` / `.impeccable/`: producto y design system (los lee impeccable).
- `PRODUCCION.md`: qué cambia al pasar de demo a producción.
- `prompts/plan-implementacion.md`: decisiones del clonado y pendientes con el cliente.
- `docs-clonado/`: brief, catálogo relevado de Instagram y lecciones del clonado.
