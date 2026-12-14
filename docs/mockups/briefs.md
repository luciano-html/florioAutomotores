# Briefs de las 5 direcciones (shape) · para aprobar antes de escribir código

Modo de todas las variantes: **Persuade** para el catálogo público (el Panel `#admin` es Operate y no cambia). Cada variante es un endpoint propio: `/v1.html` … `/v5.html`. v0 queda en `/`.

## Piezas comunes a las 5 (no se re-deciden por variante)
- **Hero:** formato VW (foto full-bleed `min(88vh, 860px)`, mín. 560 px, título marca + modelo abajo a la izquierda, bajada versión · año · km, píldora blanca "Conocé más" que abre `VehicleModal`).
- **Controles Palamedi:** autoavance 6 s, barra de progreso por marcador, pausa con hover/foco/ficha abierta/admin, contador "Destacado X de N", flechas. Abajo a la derecha.
- **Header Ferrari:** barra fina de 42–56 px, ítems CATÁLOGO · MARCAS · FINANCIACIÓN Y CANJE · SUCURSALES · CONTACTO, BUSCAR a la derecha, sidebar izquierdo de 2 columnas (activo claro, resto atenuado, fade 0.3–0.5 s). Mobile: pantalla completa con drill-down.
- **Marca:** emblema `PalazzoEmblem`, azul del logo y naranja presentes en las 5.
- **Datos reales:** 8 disponibles + 3 vendidas; precio "Consultar" salvo la Kangoo; solo fotos de `public/vehicles/`.
- **Regla de color de v0** ("naranja solo en CTA de WhatsApp, filtros activos, `Disponible` y la franja") **rige solo para v0.** En V1–V4 el naranja sigue siendo el acento de conversión, pero cada una define su propio reparto. El ámbar `#eab308` queda reservado a `Reservado` en todas.

## Decisiones abiertas (necesito tu respuesta)
1. **Fuentes nuevas.** Hoy solo está Barlow self-hosted. V1–V4 necesitan una familia propia cada una (todas OFL). Propongo instalarlas por `@fontsource/*` (paquetes npm que empaquetan los `.woff2` locales, sin CDN). Suma ~100–150 KB por variante. ¿OK?
2. **Foto del hero apaisado.** Las fotos son 4:5. En desktop propongo, por unidad, elegir la mejor de las 6 y usar `object-position`; donde no aguante el recorte, la foto va a la derecha y el resto del hero lleva un **desenfoque CSS de la misma foto**. Tengo que ver las fotos para decidir unidad por unidad. ¿Las reviso yo y te muestro la selección?
3. **Botón de pausa visible** (WCAG 2.2.2): el autoavance se pausa con hover/foco, pero un usuario táctil no tiene cómo frenarlo. ¿Lo agrego en las 5?

---

## V1 · Noir editorial
**Referencia:** Ferrari + Audi (fondo grafito, silencio visual).
- **Tesis:** la foto manda y la interfaz casi desaparece. Una vidriera de galería nocturna, no una tienda.
- **Paleta:** grafito `#101319` (Audi) y `#181818` (Ferrari) como base, texto `#f2f2f0`, gris de apoyo `#8f8f8f`. Azul Palazzo `#1c2680` solo en el emblema y en estados de foco. Naranja `#ec8a2c` únicamente en el CTA de WhatsApp.
- **Tipografía:** *Archivo* (variable, ancho extendido) con **peso 200–300** para títulos gigantes, como VW. Nav y labels en 12 px mayúsculas con 1 px de tracking, como Ferrari.
- **Layout:** secciones a todo el ancho con mucho aire. Catálogo en grilla de 2–3 columnas con foto grande y casi sin texto: marca y modelo, año · km al pie. Sin bordes visibles, la separación es el espacio.
- **Movimiento:** hero con **crossfade lento (700–900 ms) y zoom suave de 3–5 %**. Cards con zoom mínimo en hover.
- **Elemento recordable:** el título de 120 px+ en peso liviano sobre la foto.
- **No es:** tienda de ofertas ni ruido. Sin chips, sin diagonales.

## V2 · Claridad corporativa
**Referencia:** VW + Renault + Toyota.
- **Tesis:** una concesionaria seria y ordenada. Se entiende en un vistazo y transmite confianza para el que compra por primera vez.
- **Paleta:** fondo blanco `#ffffff` y gris muy claro `#f3f4f8`. Azul Palazzo `#1c2680` como color de marca (header, títulos, botones secundarios). Naranja `#ec8a2c` solo en WhatsApp. Texto `#1b2236` (el de VW).
- **Tipografía:** *Hanken Grotesk*, pesos 300 para títulos de hero y 500–600 para UI. Cuerpo 16 px.
- **Layout:** grilla de 3 columnas con cards limpias: foto 4:5, marca y modelo, versión, y el **par de acciones de Renault** ("Ver ficha" / "Consultar"). Header blanco con la barra fina.
- **Movimiento:** hero con **slide horizontal de 300–400 ms**, la transición medida en VW. Todo lo demás sobrio.
- **Elemento recordable:** el orden. Es la variante más fácil de leer y la que menos riesgo tiene.
- **No es:** oscura ni expresiva.

## V3 · Ingeniería / tech
**Referencia:** Nissan + Honda (datos, specs).
- **Tesis:** el auto es una ficha técnica. Cada unidad se lee como una tabla: año, km, motor, caja, combustible, en columnas alineadas.
- **Paleta:** fondo gris cálido muy oscuro `#14161a` con líneas de 1 px `#2a2e36`, texto `#e9ebef`. Azul eléctrico `#2f6bff` para datos y selección. Naranja `#ec8a2c` en el CTA de WhatsApp.
- **Tipografía:** *IBM Plex Sans Condensed* para títulos y *IBM Plex Mono* para **todas las cifras**, con `tabular-nums` como protagonista.
- **Layout:** el catálogo es una **grilla técnica**: cada card tiene una tabla de specs y un índice (`01 / 08`). Posibilidad de alternar entre vista de tarjetas y vista de lista/tabla. Reglas finas y esquinas rectas.
- **Movimiento:** hero con **wipe de `clip-path` de 500–600 ms**, como una cortina. Los números "cuentan" al entrar (solo con movimiento permitido).
- **Elemento recordable:** la tabla de specs visible en cada card.
- **No es:** cálido ni decorativo.

## V4 · Premium geométrico
**Referencia:** Peugeot + Audi (ángulos, contraste).
- **Tesis:** cortes, bordes y un solo acento medido. Se siente a producto de gama alta.
- **Paleta:** negro azulado `#0a0d1c` y blanco puro. Azul Palazzo `#1c2680` en planos grandes. Un solo acento por pantalla: **naranja** `#ec8a2c` en el CTA principal. Peugeot usa `#0074e8`; acá se queda el azul de marca para no perder identidad.
- **Tipografía:** *Chivo* 700–800 en mayúsculas para títulos (como Peugeot), 500 para UI.
- **Layout:** planos que se cortan en diagonal (`clip-path`), botones **rectangulares** de radio 0 y alto contraste. Cards con una esquina cortada. Alternancia de bloques azul / negro / blanco.
- **Movimiento:** hero con **corte diagonal `clip-path: polygon` de 500–700 ms** que sigue el ángulo del diseño.
- **Elemento recordable:** la diagonal repetida en hero, cards y separadores.
- **No es:** redondeado ni suave.

## V5 · Flyer Palazzo maximal
**Referencia:** los posts de Instagram del cliente (es la evolución directa de v0).
- **Tesis:** la energía del flyer llevada a una web premium. Es la más reconocible para quien viene de Instagram.
- **Paleta:** la de v0. Navy `#070b2e` / `#0d1345` / `#151c62`, azul rey `#1c2680`, naranja `#ec8a2c`, blanco. Chips con borde naranja.
- **Tipografía:** *Barlow Condensed* 800 itálica (ya self-hosted) con títulos gigantes, y Barlow para el cuerpo.
- **Layout:** modelo en condensada itálica enorme, chips de año / km / caja / versión, la **franja diagonal a −16°**, líneas de velocidad del emblema. Más densidad y más color que las otras cuatro.
- **Movimiento:** hero con **slide de 400–500 ms** donde el título entra desde abajo con un pequeño retardo, y marcadores naranjas.
- **Elemento recordable:** el título gigante itálico con la franja naranja detrás.
- **Diferencia con v0:** v0 tiene la misma identidad pero con la vidriera actual. V5 aplica el formato VW (hero a sangre) y el header Ferrari con sidebar, y sube la escala y la ambición.
- **No es:** minimalista.

---

## Cómo se distinguen entre sí
| | Fondo | Tipografía | Forma | Hero |
|---|---|---|---|---|
| V1 | grafito | liviana, enorme | sin bordes | crossfade + zoom |
| V2 | blanco | grotesca sobria | cards limpias | slide |
| V3 | gris oscuro | condensada + mono | tabla, reglas finas | wipe |
| V4 | negro azulado | mayúsculas pesadas | diagonales, esquinas cortadas | corte diagonal |
| V5 | navy | condensada itálica | franja −16°, chips | slide + título |
