# Prompt para Claude CLI: clonar el catálogo Palazzo para Florio Automotores

> **Cómo usarlo:** abrí una terminal en `F:\Proyectos\florioAutomotores` (donde está esta carpeta `docs-clonado/`), corré `claude` y pegá todo lo que está debajo de la línea.

---

Vamos a clonar el catálogo web de **Pablo Palazzo Automotores** (`F:\Proyectos\PabloPalazzoAutomotores`) para un cliente nuevo: **Florio Automotores** (`@florioautomotores`, Santa Fe capital), con su marca, sus colores y su catálogo real de Instagram.

## 0. Leé primero (sin preguntarme lo que ya responden)

Todo está en `docs-clonado/`:
- `BRIEF-florio.md`: datos reales del negocio (2 locales, 3 vendedores con WhatsApp, colores del logo, tono, 0 KM + usados).
- `CATALOGO-florio.md`: 8 disponibles + vendidos, con datos de cada caption, código de post, slug de foto y destacados propuestos.
- `LECCIONES-palazzo.md`: errores que ya cometimos y cómo evitarlos. **Respetalas.**
- `descargar-fotos-ig.js`: script de fotos ya configurado para Florio.
- `referencias/`: capturas del perfil, del cartel del local y del logo "FA".

Y del repo origen (`F:\Proyectos\PabloPalazzoAutomotores`): `README.md`, `PRODUCT.md`, `DESIGN.md`, `.impeccable/`, `vite.config.ts` (multi-página: portada `index.html` + `v2.html`, `v3.html`, `v4.html` + `ventajas.html`), `src/data/initialVehicles.ts`, `src/types/vehicle.ts`, `src/variants/` y `scripts/`.

## 1. Plan con grill-me ANTES de tocar código

Usá el método **grill-me de Matt Pocock**: entrevistame sobre las decisiones abiertas, **de a pocas preguntas por vez y con tu recomendación marcada**, hasta que tengamos un plan cerrado. Si algo se puede responder leyendo el repo o los docs, leelo en vez de preguntar. Decisiones mínimas a cerrar:

- **D1. Stock:** ¿los 8 disponibles + los 3 vendidos con ⭐? (recomendado) ¿O sumar más?
- **D2. Base clara u oscura:** el logo de Florio es blanco con rojo y verde, y Palazzo era navy oscuro. ¿Las variantes pasan a base clara, quedan oscuras con acentos rojo/verde, o depende de cada variante?
- **D3. WhatsApp con 3 vendedores:** ¿un número principal (Agustín) + los otros en la ficha?, ¿la ficha muestra los 3 para elegir?, ¿rotación automática?
- **D4. 0 KM:** cómo se muestra una unidad 0 KM (badge "0 KM", km oculto, categoría o filtro "0 KM / Usados").
- **D5. Tipografía:** el "FA" del logo es una sans bold geométrica. Proponé 2–3 opciones libres (Google Fonts/OFL), self-hosted.
- **D6. Variantes:** ¿se mantienen v2, v3 y v4 con la portada para elegir, o se clona una sola?
- **D7. Datos faltantes:** horarios, coordenada exacta de Monseñor Zaspe 3556, año de la Haval 0 KM y colores de cada unidad: preguntamelos o dejalos marcados "a confirmar".
- **D8. Repo:** ¿ya existe `github.com/luciano-html/florioAutomotores` para el remote?

Guardá el plan cerrado en `prompts/plan-implementacion.md`, con una tabla de decisiones como la de Palazzo.

## 2. Copiar la base (historial nuevo)

1. Copiá `F:\Proyectos\PabloPalazzoAutomotores` dentro de `F:\Proyectos\florioAutomotores` **excluyendo**: `.git/`, `node_modules/`, `dist/`, `public/vehicles/` (las fotos de Palazzo), `docs/mockups/capturas/` y `*.tsbuildinfo`. No pises `docs-clonado/`.
2. Borrá o reemplazá lo que es solo de Palazzo: `prompts/mockups-impeccable.md`, `prompts/referencias/`, `prompts/plan-implementacion.md` (va el nuevo), `docs/mockups.md`, `docs/mockups/briefs.md`, `public/palazzo-emblem.svg`. `docs/research/referencias-autos.md` es genérico y se queda.
3. `git init`, rama `main`, `git config core.fileMode false` y remote si D8 lo confirma. **Primer commit = la base copiada sin cambios** (`chore: base clonada de PabloPalazzoAutomotores`), así queda el diff del rebrand limpio.

## 3. Rebrand completo

- **Datos** (`src/data/initialVehicles.ts`): `DEFAULT_CONFIG` con el nombre, los 2 locales con coordenadas (de `BRIEF-florio.md`), los WhatsApp según D3, los servicios ("0 KM · Usados · Consignaciones · Tomamos tu usado · Financiación"), Instagram y horarios (o "a confirmar"). `INITIAL_VEHICLES` desde `CATALOGO-florio.md`, con el texto del caption **sin inventar nada** y `photos(id, 6)`.
- **Tipos y lógica:** lo que pidan D3 y D4 (ej. `sellers: {name, phone, display}[]` en la config, `condition: '0km' | 'usado'` en `Vehicle`), ajustando `whatsapp.ts`, el filtro, las cards y la ficha.
- **Marca:** emblema nuevo `FlorioEmblem` en `src/components/Icons.tsx` y `public/florio-emblem.svg`: un monograma "FA" (F roja `#c41a1e`, A verde `#268a3e`) sobre blanco con marco azul, **dibujado como SVG tipográfico/geométrico simple**, no copiado ni trazado pixel a pixel del logo. Reemplazá `PalazzoEmblem` en todos lados.
- **Colores y tipografía:** tokens de `global.css`, `vx-base.css`, `v2.css`, `v3.css` y `v4.css`, `landing.css` y `ventajas.css` según D2 y D5. Contraste AA en texto sobre rojo y verde. Rojo y verde nunca son el único diferenciador de estado: siempre va texto o ícono.
- **Textos:** `index.html` (portada), `v2.html`, `v3.html`, `v4.html`, `ventajas.html` (reescribila para Florio: 0 KM + usados, 3 vendedores, 2 locales en Santa Fe), `VariantApp.tsx` ("Automotores · Santo Tomé" → Santa Fe), `navContent.ts` (marcas calculadas del stock nuevo) y `heroFraming.ts` (encuadre por unidad nueva, después de ver las fotos).
- **Docs:** `README.md`, `PRODUCT.md`, `DESIGN.md`, `.impeccable/design.json`, `.impeccable/surfaces/*`, `PRODUCCION.md` y `package.json` (`name: "florio-automotores-web"`).
- **Barrido final:** `grep -rni "palazzo\|santo tom\|4216936\|balcarce\|hernandarias"` en `src/`, `*.html`, `public/` y los docs del root tiene que dar **0** resultados.

Commits por fase (datos, marca, textos, docs). **No pushees.**

## 4. Fotos (las bajo yo)

Vos **no podés** bajar fotos de Instagram (lección 1). Cuando el código esté listo:
1. Copiá `docs-clonado/descargar-fotos-ig.js` a `scripts/descargar-fotos-ig.js`.
2. **Frená y avisame** que corra el script. Recordame: grilla de `@florioautomotores`, `allow pasting` a mano, pegar el contenido y no la ruta, permitir descargas múltiples y mover a `public/vehicles/`.
3. Cuando te avise, verificá: un archivo por nombre (sin " (1)"), todos ≥ 1080 px de ancho y sin texto ni flyer encima. Mostrame la primera foto de cada unidad.
4. Corré `node scripts/miniaturas-tarjetas.js`, ajustá `heroFraming.ts` mirando las fotos y commiteá.

**Regla dura: NO GENERES NUNCA IMÁGENES** (ni IA, ni SVG de autos, ni fondos, ni upscaling). Solo fotos reales de `@florioautomotores`.

## 5. Verificación y cierre

- `npm ci && npm run build` sin errores.
- Capturas con Playwright de la portada, v2, v3, v4 y ventajas en 375 y 1440 px → `docs/capturas/`. Revisalas vos y corregí lo que se vea mal (contraste, cortes de foto, textos de Palazzo que hayan quedado).
- Corré el critique o audit de impeccable sobre la variante que recomiendes.
- Resumen final: qué quedó, decisiones tomadas, pendientes a confirmar con el cliente (horarios, Zaspe, año Haval) y el comando de push para que lo corra yo.
