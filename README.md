# Pablo Palazzo Automotores · Catálogo web

Catálogo web + panel de gestión para [@automotores.pablopalazzo](https://www.instagram.com/automotores.pablopalazzo/) (autos usados, Santo Tomé, Santa Fe). Vite + React + TypeScript, demo publicada en Vercel con tres propuestas (ver `docs/mockups.md`).

## Primer arranque

```bash
npm ci
npm run dev   # http://127.0.0.1:5174
```

### Fotos de las unidades

Las fotos son las fotos limpias (sin flyer) de cada post de Instagram y no vienen en el repo hasta que las bajes:

1. Abrí https://www.instagram.com/automotores.pablopalazzo/ en Chrome con tu sesión.
2. F12 → Console → pegá todo `scripts/descargar-fotos-ig.js` y Enter. Si Chrome pregunta, permití las descargas múltiples.
3. Mové los `.jpg` de Descargas a `public/vehicles/` (nombres tipo `vw-amarok-comfortline-2022-1.jpg`).
4. `git add public/vehicles && git commit -m "chore(fotos): fotos reales de Instagram"`

El script lee la grilla en el momento, así que se puede volver a correr cuando quieras. Con `window.__PP_ONLY = ['renault-kangoo-2015']` antes de pegarlo baja una sola unidad.

## Docs

- `PRODUCT.md` / `DESIGN.md`: producto y design system (los lee impeccable).
- `PRODUCCION.md`: qué cambia al pasar de demo a producción.
- `prompts/`: plan de implementación y prompt de mockups para Claude CLI.
