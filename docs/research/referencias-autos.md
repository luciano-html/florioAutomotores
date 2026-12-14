# Referencias de sitios oficiales de autos

Relevamiento del 2026-12-11 sobre sitios `.com.ar` (y Ferrari, Porsche internacional). Los valores salen de `getComputedStyle` en la home, a 1905 px de ancho. Es solo texto: no se guardaron imágenes de esos sitios.

Alcance: el relevamiento fue sobre la home. No se midieron hover, transiciones ni mobile salvo donde se indica. Eso queda para validar en la implementación.

## Hallazgos por sitio

### Volkswagen Argentina (formato a imitar: hero)
- **Hero:** ~777 px de alto con viewport de 863 px (≈ 90vh). Foto full-bleed, título abajo a la izquierda.
- **Título:** fuente propia `vw-head`, ~52 px, **peso 200 (ultra liviano)**, blanco, tracking −0.7 px. Es el contraste con la bajada, no el tamaño, lo que lo hace elegante.
- **Bajada:** `vw-text`, 16 px, peso 400 ("El nuevo ícono de Volkswagen").
- **Botón:** píldora blanca "Conocé más". Radio 100 px, alto 44 px, padding 0 32 px, texto `#1b2236`, transición de color/fondo de 0.1 s ease-in-out.
- **Scrim:** no hay gradiente en el DOM del hero. El contraste se resuelve en la propia foto, que tiene la zona inferior oscura. **Para nosotros esto no aplica:** las fotos de Instagram no vienen preparadas, así que necesitamos scrim propio.
- Debajo del hero: "Productos destacados" en cards por modelo. Nav: Modelos · Oportunidades · Configurá tu Volkswagen.
- **Robar:** peso ultraliviano con título grande, píldora blanca, bajada de una línea.

### Ferrari (formato a imitar: header + sidebar)
- **Barra:** muy fina (el `<header>` mide ~25 px de contenido), transparente sobre el hero. Texto blanco 12 px, **mayúsculas con tracking 1 px**, tipografía propia `Body-Font`.
- **Ítems:** RACING · SPORTS CARS · COLECCIONES · EXPERIENCIAS · ABOUT US.
- **Titulares:** `FerrariSans`, peso 500, sin mayúsculas.
- **Acento:** casi no usa color. Blanco sobre negro y un azul (`#3860be`) puntual.
- **Sidebar (medido abriendo "Sports Cars"):** es un panel `position: fixed` a pantalla completa, fondo `#181818`, con **tres zonas en fila**:
  - barra de acciones de **72 px** (logo y botón cerrar);
  - lista de categorías de **320 px**;
  - área de vista previa de **1528 px** (el resto), con fade de opacidad de 0.3–0.5 s al cambiar de categoría.
- **Lista de categorías:** 13 px, peso 400, sin mayúsculas, filas de 24 px separadas cada 40 px. La **activa va en blanco** (`#fff`) y las demás en **gris `#8f8f8f`**. Sin ícono ni borde: solo el cambio de color.
- **Contenido de la vista previa:** lista de links del grupo (Gama: los modelos uno por uno; Configura: Tailor Made, Servicios financieros…), más CTAs en mayúsculas ("DISCOVER MORE", "CONFIGURAR", "SOLICITAR").
- Incluye un `focus-trap` propio dentro del panel (a11y).
- **Adaptación a nuestro sidebar:** Ferrari lo usa a pantalla completa. Nosotros lo hacemos **como panel lateral izquierdo** (según el prompt), por lo que tomamos de acá las proporciones (barra de acciones angosta + lista + contenido), el gris/blanco de activo/inactivo y el fade de 0.3–0.5 s.
- **Robar:** barra mínima en mayúsculas, silencio visual y blanco/gris como único acento.

### Renault Argentina
- Header alto (~128 px) con links secundarios arriba ("comparar modelos", "ver catálogos", "solicitá un asesor").
- Tipografía propia `NouvelR`, en minúsculas. Fondo blanco.
- Botones **rectangulares negros (radio 0)** con "descubrí" y "configurar" por modelo.
- **Robar:** par de acciones por card ("descubrí" / "configurar") → "Ver ficha" / "Consultar".

### Nissan Argentina
- Fuentes `Nissan Light / Regular / Bold`. Título 48 px en mayúsculas, peso 400.
- Botones píldora (radio 40 px) **"CONOCÉ MÁS" en mayúsculas**, negros o blancos según el fondo.
- Nav: VEHÍCULOS · CONSEGUÍ TU NISSAN · POSVENTA · ATENCIÓN AL CLIENTE, con accesos "Solicitar cotización / Catálogos / Financiaciones / Concesionarios".
- **Robar:** el uso de "Financiaciones" y "Concesionarios" como accesos directos de primer nivel.

### Honda Argentina
- Home sobria: Arial + una fuente propia, fondo blanco, títulos de 22 px peso 400.
- La navegación se arma con JavaScript y el relevamiento automático no la detectó.
- Dato limitado. No se usa como referencia fuerte.

### Audi Argentina
- **Fondo oscuro** (`#101319`) con texto casi blanco (`#fcfcfd`). Fuente propia `AudiType`.
- Título del hero de 44 px, peso 400, sin mayúsculas ("Nuevo Audi A6").
- Nav mínima de tres ítems: **Modelos · Buscar y comprar · Clientes**.
- Botones **píldora** (radio 999 px) en grises azulados (`#404a59`, `#657081`) y una variante fantasma sin fondo ("Ver listado"). Pares de acción "Ver mapa" / "Ver listado" para buscar concesionario.
- Tiene "Buscar y comprar" como entrada propia, que es justo lo que hace nuestro catálogo.
- **Robar:** fondo grafito azulado en lugar de negro puro, botón fantasma junto al sólido y nav de pocas palabras.

### Porsche (sitio internacional)
- Fuente propia `Porsche Next`, fondo oscuro.
- `porsche.com/argentina/` devuelve 404, así que se usó `/international/`. Esa home arma su interfaz con web components y el relevamiento automático no pudo leer navegación, botones ni tamaños.
- **Evidencia débil:** solo tengo la tipografía. No se toma ninguna medida de Porsche como referencia.

### Peugeot Argentina
- Nav: NUESTRA GAMA · COMPRAR · POSTVENTA · UNIVERSO PEUGEOT · OFERTAS.
- Títulos **700 en mayúsculas** (25 px). Botones rectangulares radio 0, **azul `#0074e8`** y negro.
- Fuentes `stellantis-ui` + `Peugeot`.
- Segmenta por "Particulares / Utilitarios", útil porque nuestro stock tiene pick-ups y utilitarios.
- **Robar:** botones cuadrados de alto contraste y el CTA "Contactar asesor".

### Toyota Argentina
- Header blanco de ~75 px. Nav: Modelos · Comprá · Alquilá · Mi Toyota · Descubrí · Contactanos.
- Cards con "Ver modelo" en botón blanco radio 0. Una sola familia tipográfica (`Toyota`).
- **Robar:** nombres de acción en lenguaje simple ("Comprá").

## Qué tomamos de cada uno

| Sitio | Qué tomamos | Dirección que lo usa |
|---|---|---|
| VW | Hero ~90vh, título peso liviano, píldora blanca, bajada de una línea | Todas (formato pedido) |
| Ferrari | Barra fina, mayúsculas con tracking, sidebar de 2 columnas, blanco/gris | Todas (formato pedido); **V1 Noir editorial** como estilo |
| Renault | Par de acciones por card, fondo claro y orden | **V2 Claridad corporativa** |
| Nissan | Píldora en mayúsculas, accesos a Financiaciones y Concesionarios | **V3 Ingeniería/tech** |
| Honda | Sobriedad (evidencia débil) | **V3** de refuerzo |
| Porsche | Solo tipografía; sin medidas (evidencia débil) | ninguna |
| Audi | Fondo grafito azulado, píldoras con variante fantasma, nav de 3 ítems, "Buscar y comprar" | **V1 Noir editorial** (paleta) y **V4** |
| Peugeot | Botones cuadrados, azul eléctrico, títulos 700 en mayúsculas, "Particulares/Utilitarios" | **V4 Premium geométrico** |
| Toyota | Copy simple, header blanco limpio | **V2** |
| Instagram del cliente | Navy + naranja, condensada itálica, chips con borde | **V5 Flyer Palazzo** |

## Transiciones de carrusel para las demos

**Medido en VW Argentina** (observando el carrusel de la home mientras avanzaba solo):
- Es un **riel horizontal**: un contenedor flex con los 6 slides en fila (6 × 1905 px) que se mueve con `transform: translateX(-N × ancho)`.
- Regla de transición `transform 0.3s`. En el muestreo el desplazamiento de un slide completo tardó ~300–350 ms, con curva que arranca y frena suave.
- Cuando no está animando lleva una clase `noAnimate` (sin transición), que se usa para saltos sin animar (ej. el loop o el cambio por marcador).
- Avanza solo, sin pausa visible.
- No pude medir el intervalo de autoavance ni las flechas: el botón "siguiente" no se encontró por `aria-label`.

**Medido en Ferrari:** el cambio de contenido en el sidebar es un **fade de opacidad** de 0.3–0.5 s, sin movimiento.

Lo que sigue **no fue medido en ningún sitio**: son técnicas CSS estándar que propongo para diferenciar las variantes. Se prueban en las demos, no son una copia de nadie.

| Variante | Transición propuesta | Cómo se hace | Duración |
|---|---|---|---|
| V0 | La actual, sin cambios | | |
| V2 Claridad corporativa | **Slide horizontal** (la de VW) | `translateX` sobre un riel, `transform .3s` | 300–400 ms |
| V1 Noir editorial | **Crossfade lento + zoom suave** (estilo Ken Burns, 3–5 % de escala) | opacidad entre slides apilados + `scale` | 700–900 ms |
| V3 Ingeniería/tech | **Wipe con `clip-path`**: la nueva foto se revela como una cortina horizontal | `clip-path: inset(0 100% 0 0)` → `inset(0)` | 500–600 ms |
| V4 Premium geométrico | **Corte diagonal** (`clip-path: polygon`) que sigue los ángulos del diseño | `polygon()` animado | 500–700 ms |
| V5 Flyer Palazzo | **Slide con título que entra desde abajo** y marcadores naranjas | riel + `translateY` del texto con retardo | 400–500 ms |

Reglas para todas:
- Con `prefers-reduced-motion` la transición pasa a un corte instantáneo.
- Se anima solo `transform`, `opacity` y `clip-path` (nada de `left` ni `width`).
- La barra de progreso de 6 s de Palamedi se mantiene en todas. Se reinicia al cambiar de slide.
- Hay que **precargar** la foto del slide siguiente para que no parpadee: las fotos pesan ~1266 × 1600.

## Pendientes de esta investigación
- VW: medir el intervalo de autoavance, las flechas y el comportamiento mobile (la transición del riel ya está medida).
- Honda: relevar con la navegación ya renderizada.
- Porsche: relevar la home de Argentina cuando esté disponible, o leerla con un método que atraviese web components. Hoy no aporta medidas.
- BMW y Mercedes-Benz quedaron fuera. Con 9 sitios se supera el mínimo del prompt, pero BMW sumaría a V4.
