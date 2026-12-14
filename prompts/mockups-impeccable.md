# Prompt para Claude CLI: 5 mockups del catálogo Pablo Palazzo con impeccable

> Cómo usarlo: abrí una terminal en la raíz del repo `PabloPalazzoAutomotores`, corré `claude` y pegá todo lo que está debajo de la línea.
> Antes, asegurate de tener las fotos en `public/vehicles/` (ver `scripts/descargar-fotos-ig.js`).

---

Usá el skill **impeccable** (`/impeccable`) sobre este repo para diseñar e implementar **5 mockups distintos** del catálogo web de **Pablo Palazzo Automotores** (concesionaria de usados, Santo Tomé, Santa Fe). Cada mockup tiene que ser un estilo visual claramente diferente, inspirado en sitios oficiales de marcas de autos reconocidas.

## 0. Contexto que ya existe (leelo antes de nada)

- `PRODUCT.md`, `DESIGN.md`, `.impeccable/design.json`, `.impeccable/surfaces/src-app-tsx.md`: producto, usuarios, marca y design system actual (navy `#070b2e` / `#151c62`, azul rey `#1c2680`, naranja `#ec8a2c`, Barlow Condensed 800 itálica + Barlow).
- `src/data/initialVehicles.ts`: 11 unidades reales (8 disponibles y 3 vendidas), con config de 2 sucursales, WhatsApp, horarios e Instagram.
- `src/App.tsx`: la vidriera de destacados actual, con los **controles que hay que conservar** (ver punto 3).
- `prompts/referencias/`: capturas de referencia que mandó el cliente:
  - `01-vw-hero-amarok.png`, `04-vw-hero-tera.png` y `05-vw-hero-golf-gti.png`: hero de destacados de Volkswagen Argentina (**formato a imitar**).
  - `02-ferrari-header.png` y `03-ferrari-sidebar.png`: header de Ferrari y el sidebar izquierdo que se abre al tocar un ítem (**formato a imitar**).
- Stack: Vite + React 18 + TypeScript, CSS plano (`src/styles/global.css`), Leaflet para el mapa, deploy en GitHub Pages con `base: './'`.

No vuelvas a preguntar lo que ya responden esos archivos. Si `PRODUCT.md` o `DESIGN.md` ya existen, no corras `teach` de nuevo.

## 0.1 Guardar el diseño actual como base (ANTES de tocar nada)

El diseño que hay hoy en el repo es la **base de comparación (v0)** y tiene que quedar intacto para poder ver las diferencias con cada mockup:

1. Antes del primer cambio creá un tag de git: `git tag diseno-base-v0`. Así siempre se puede volver con `git checkout diseno-base-v0` o comparar con `git diff diseno-base-v0`.
2. **No modifiques** el diseño actual: `src/App.tsx` (su markup), `src/styles/global.css` y los componentes de `src/components/` que usa v0. Si necesitás extraer lógica compartida (hooks del hero, filtros, sidebar), hacelo sin cambiar cómo se ve v0. Al terminar, v0 tiene que verse **pixel por pixel igual** que en el tag.
3. v0 se ve sin parámetro y también con `?v=0`, y es la primera opción del selector de variantes ("v0 · Diseño actual").
4. Sacá capturas con Playwright de v0 y de cada variante en 375 px y 1440 px (primer viewport + página completa) y guardalas en `docs/mockups/capturas/` (ej. `v0-1440.png`, `v3-375-full.png`). Son capturas de la propia web, no imágenes generadas.
5. En `docs/mockups.md`, cada variante va comparada contra v0 (captura lado a lado y una lista de qué cambia: header, hero, cards, tipografía, paleta, densidad).

## 1. Investigación previa (obligatoria, ANTES de diseñar)

Navegá y estudiá sitios oficiales de venta de autos de renombre. Mínimo:
- Volkswagen Argentina: https://www.volkswagen.com.ar/es.html. Estudiá a fondo el **carrusel hero de la home**: imagen full-bleed, título enorme abajo a la izquierda, bajada, botón blanco tipo píldora "Conocé más", y controles abajo a la derecha. Mirá también cómo resuelven el scrim/degradado sobre la foto, la tipografía, los tiempos de transición y el comportamiento en mobile.
- Ferrari Argentina: https://www.ferrari.com/es-AR. Estudiá el **header**: barra negra fina, logo a la izquierda, ítems en mayúsculas con tracking amplio (RACING, SPORTS CARS, COLECCIONES…) y SEARCH a la derecha. Al tocar cualquier ítem se abre un **sidebar desde la izquierda** con logo, botón circular de cerrar, label de sección, columna 1 con categorías y chevron (la activa en blanco, el resto en gris) y columna 2 con los links de la categoría activa (algunos con acordeón ▾).
- Al menos 5 más, entre: Renault, Nissan, Honda, Peugeot, Toyota, Porsche, BMW, Audi, Mercedes-Benz, Hyundai, Kia o Jeep. Preferí los sitios argentinos (`.com.ar`) cuando existan.

De cada sitio anotá: paleta, tipografía, grilla, cómo presenta las fichas y cards de modelo, el patrón de navegación, la densidad, los microdetalles (hover, transiciones) y qué se podría robar para una concesionaria chica de usados.

**Entregable:** `docs/research/referencias-autos.md` con hallazgos por sitio y una tabla final de "qué tomamos de cada uno". Solo texto: no guardes imágenes de esos sitios en el repo.

## 2. Las 5 direcciones

Con la investigación, proponé 5 direcciones visuales **bien distintas entre sí**. Punto de partida sugerido (ajustalo según lo que encuentres):

1. **Noir editorial**, en clave Ferrari/Porsche: negro casi puro, tipografía gigante, mucho aire y fotos protagonistas.
2. **Claridad corporativa**, en clave VW/Renault: fondo claro, azul Palazzo como color de marca y orden de grilla limpio.
3. **Ingeniería/tech**, en clave Nissan/Honda: grilla técnica, specs en tabla y numerales tabulares protagonistas.
4. **Premium geométrico**, en clave Peugeot/Audi: ángulos, contraste alto y acentos de color medidos.
5. **Flyer Palazzo maximal**: la energía de los posts de Instagram del cliente (navy + naranja, condensada itálica, chips con borde naranja), llevada a web premium.

Por cada dirección usá `/impeccable shape` para el brief (tesis, paleta, tipografía, layout, motion) y mostrámelos **antes de escribir código**. Esperá mi OK o mis ajustes. Después implementalas una por una.

La marca Pablo Palazzo (nombre, logo `PalazzoEmblem`, azul del logo y naranja) tiene que ser reconocible en las 5, aunque cambie el estilo.

## 3. Requerimientos comunes a las 5 variantes

### 3.1 Destacados: formato VW con los controles de Palamedi
- Hero de destacados con el **formato del hero de Volkswagen** (`01-vw-hero-amarok.png`): foto full-bleed de borde a borde, alto aprox. `min(88vh, 860px)` y mínimo 560px, scrim degradado para que lea el texto, **título grande** (marca + modelo) abajo a la izquierda, bajada (versión · año · km) y botón blanco tipo píldora **"Conocé más"**.
- **"Conocé más" abre la ficha** (el `VehicleModal` existente, con fotos y CTA a WhatsApp). No va directo a WhatsApp.
- **Controles: los del ejemplar Palamedi, no los de VW.** Reutilizá la lógica de `src/App.tsx`:
  - autoavance cada **6 s** con barra de progreso animada en cada marcador (`hero-marker` / `hero-marker-fill`, que avanza en `onAnimationEnd`);
  - pausa al hacer hover o foco sobre los controles, al abrir la ficha y en el panel admin (`heroTimerPaused`);
  - contador "Destacado X de N";
  - flechas anterior y siguiente;
  - posicionalos donde VW pone los suyos (abajo a la derecha, agrupados) y adaptá solo el estilo a cada variante.
  - Si creés que hace falta un botón de pausa visible por WCAG 2.2.2, **preguntame antes** de agregarlo.
- Slides: las unidades con `featuredRank` (orden 1–4).
- **Fotos:** las de Instagram son **verticales 4:5** (~1266×1600). Para el hero apaisado elegí, por unidad, la foto que mejor aguante el recorte (`object-fit: cover`) y ajustá `object-position`. Podés sumar campos opcionales al tipo `Vehicle` (ej. `heroImage?: string`, `heroPosition?: string`). En desktop está permitido un layout que combine la foto con un fondo de color de la marca o un desenfoque **de la misma foto vía CSS** (`filter: blur`). Prohibido extender, reencuadrar con IA o generar fondos.

### 3.2 Header: formato Ferrari con sidebar izquierdo
- Barra superior fina (≈ 42–56px) estilo `02-ferrari-header.png`: logo/emblema Palazzo a la izquierda, ítems en mayúsculas con tracking amplio y **BUSCAR** a la derecha (enfoca el buscador del catálogo).
- Ítems de la barra: **CATÁLOGO · MARCAS · FINANCIACIÓN Y CANJE · SUCURSALES · CONTACTO**.
- Al tocar **cualquier** ítem se abre un **sidebar desde la izquierda** (`03-ferrari-sidebar.png`), con esa sección activa:
  - arriba: emblema y botón circular de cerrar (✕); label de sección en mayúsculas chicas;
  - columna 1: categorías con chevron `›`; la activa en blanco o color pleno y el resto atenuado;
  - columna 2: links de la categoría activa; los que tienen subitems llevan acordeón `▾`.
  - Contenido:
    - **Catálogo** → Autos · SUV · Pick-ups · Utilitarios · Ver todo · Vendidos recientes (cada uno aplica el filtro y scrollea al catálogo).
    - **Marcas** → las marcas que hay en stock, calculadas desde `INITIAL_VEHICLES` (hoy: Volkswagen, Toyota, Ford, Mercedes-Benz, Citroën, Renault y Nissan), con la cantidad de unidades.
    - **Financiación y Canje** → Entrega del 50% y el resto en cuotas · Tomamos tu usado · Consignaciones · Consultar por WhatsApp.
    - **Sucursales** → Balcarce 1656 · Hernandarias 2144 (▾ con dirección, "Cómo llegar" y horarios) · Ver mapa.
    - **Contacto** → WhatsApp 342 421-6936 · Instagram @automotores.pablopalazzo.
  - Comportamiento: cierra con Esc, con clic en el backdrop y con ✕; focus trap; devuelve el foco al ítem que lo abrió; bloquea el scroll del body; `aria-expanded`/`aria-controls`; respeta `prefers-reduced-motion`.
  - Mobile: el sidebar ocupa la pantalla completa y las 2 columnas pasan a navegación drill-down (nivel 1 → nivel 2 con botón "volver"). La barra muestra emblema + hamburguesa + buscar.

### 3.3 Lo que NO cambia
- Fuente de datos (`initialVehicles.ts` + `storage.ts`), filtros, buscador, `Ocultar vendidos`, `VehicleModal`, Panel de Gestión `#admin`, armado de mensajes de WhatsApp y mapa con 2 sucursales. **Cada variante cambia la presentación, no la funcionalidad.**
- Precio "Consultar" cuando no está publicado (solo la Kangoo tiene precio).
- Textos en español rioplatense, con el tono comercial de los posts del cliente.

## 4. Implementación de las variantes

- Las 5 viven **dentro de la app** y se eligen con `?v=1` … `?v=5`. Sin parámetro (o con `?v=0`) se ve el diseño actual intacto (ver 0.1).
- Estructura sugerida: `src/variants/v1/…v5/` con su layout, header, hero y estilos **scopeados** (ej. `[data-variant="v3"] …` o CSS Modules) para que no se pisen entre sí ni con `global.css`. Compartí la lógica (estado de vehículos, filtros, hero timer, sidebar) en hooks y componentes comunes (ej. `src/shared/useHeroCarousel.ts`, `src/shared/SideNav.tsx`) y variá solo la piel.
- Agregá un selector flotante chico ("v0 · Diseño actual" + Variantes 1–5) para saltar entre mockups durante la demo. Que sea ocultable y no tape el CTA de WhatsApp.
- Tipografías: solo libres (Google Fonts / OFL), **self-hosted** en `src/assets/fonts/` como hoy. Nada de CDNs externos.
- Responsive real: 375, 768, 1280 y 1440 px. Targets táctiles ≥ 44px.
- `npm run build` tiene que pasar sin errores ni warnings de TypeScript.
- Commits: uno por variante con mensaje convencional (ej. `feat(v3): mockup ingeniería/tech`). **No hagas push**: los push los apruebo yo a mano.

## 5. Regla dura sobre imágenes

**NO GENERES NUNCA IMÁGENES.** Ni con IA, ni ilustraciones SVG de autos, ni fondos generados, ni upscaling, ni outpainting, ni fotos de stock. Las únicas imágenes de vehículos permitidas son las de `public/vehicles/*.jpg`, que son las fotos reales de `@automotores.pablopalazzo` (fotos limpias del carrusel, nunca el flyer con texto). Si faltan fotos, frená y avisame que corra `scripts/descargar-fotos-ig.js`. Los íconos siguen siendo los SVG de trazo de `src/components/Icons.tsx`. Las capturas de pantalla de la propia web (Playwright) para revisar los mockups sí están permitidas.

## 6. Cierre

Al terminar cada variante corré la revisión final de impeccable (critique/audit) y corregí lo que marque. Al final dejá `docs/mockups.md` con:
- una tabla con v0 (diseño actual) y las 5 variantes: nombre, referencia de marca, paleta, tipografías, qué la hace distinta y URL `?v=N`;
- la comparación de cada variante contra v0, con las capturas de `docs/mockups/capturas/`;
- tu recomendación de cuál mostrarle primero al cliente y por qué;
- los pendientes o dudas abiertas.
