# Lecciones del clonado Palamedi → Palazzo (para no repetir errores)

## Fotos de Instagram
1. **Desde la nube o la VM el agente no puede bajar fotos de Instagram** (bloquean el CDN `*.fbcdn.net`). **Desde la compu local sí (Florio, 14/12/2026):**
   - Claude in Chrome abre cada post directo (`/p/<código>/`), con la sesión de Luciano iniciada. Ahí las fotos vienen en resolución original, no los 750 px del modal de la grilla.
   - El agente recorre el carrusel con `javascript_tool` y manda cada JPG por `postMessage` a una pestaña `http://127.0.0.1:8765/bridge`. Esa pestaña la sirve `docs-clonado/receptor-fotos.py <carpeta destino>` y escribe los archivos.
   - Lo que **no** funciona: devolver las URLs al agente (la herramienta bloquea las URLs firmadas); `a.download` (Chrome de Luciano pregunta dónde guardar cada archivo, y las ventanas del sistema no se ven); `fetch` directo a localhost desde instagram.com (lo bloquea la política de seguridad de Instagram).
   - El script de consola sigue siendo el plan B, para que Luciano lo corra a mano.
2. **Pegar el contenido del script, no la ruta.** Pegar `scripts/descargar-fotos-ig.js` tira `ReferenceError: scripts is not defined`.
3. **`allow pasting` se escribe a mano** en la consola de Chrome, una sola vez por pestaña. Si se pega, no cuenta.
4. **El comando de PowerShell va en PowerShell, no en Chrome.** `Get-Content … | Set-Clipboard` en la consola de Chrome da `SyntaxError: Unexpected identifier 'F'`. Lo más simple: abrir el archivo en VS Code y copiar todo.
5. **Resolución: usar el srcset, no `currentSrc`.** El modal de Instagram muestra 320–480 px; el `srcset` trae hasta **1080 px**. La primera corrida de Palazzo bajó todo en 320/720 px y hubo que repetir.
6. **Duplicados " (1)".** Si se corre dos veces, Chrome agrega " (1)". Antes de mover a `public/vehicles/`, dejar un solo archivo por nombre (el de mayor resolución).
7. **Flyer vs foto limpia.** En Palazzo la slide 1 es un flyer con texto y se saltea (`SALTEAR_PRIMERA = true`). En Florio son fotos limpias desde la slide 1 (`false`).
8. **Fotos verticales 4:5** (1080×1350). Para el hero apaisado hay que encuadrar con `object-position` por unidad (`src/variants/shared/heroFraming.ts`).
9. **Miniaturas:** después de tener las fotos, correr `node scripts/miniaturas-tarjetas.js`, que genera `public/vehicles/thumbs/` con la primera foto en 540 px para las cards.
10. **Nunca generar imágenes** (ni IA, ni SVG de autos, ni outpainting). Solo fotos reales del Instagram del cliente.

## Datos
11. **Cruzar caption vs flyer.** En Palazzo, la Suran decía 2016 en el caption y 2017 en el flyer. Ante la duda, gana el caption y se avisa.
12. **"Contenido de IA".** Instagram marca algunos posts así (en Florio, el Peugeot 208). Usarlos, pero avisarle al cliente.
13. **Coordenadas:** Nominatim con `viewbox` acotado a la ciudad. Si la numeración no existe en OSM, marcar la coordenada como aproximada.
14. **No abrir historias destacadas** para buscar datos: Instagram le avisa al negocio que tu cuenta las vio.
15. **Precio:** si el post no lo publica, `priceMode: 'consultar'`. Nunca inventarlo.

## Git y Windows
16. **Historial nuevo** por cliente: `git init` limpio, sin los commits del cliente anterior.
17. **Windows + VM:** si después de copiar el repo git marca todo como modificado, correr `git config core.fileMode false`.
18. **Push:** lo hace Luciano a mano. El agente commitea y avisa, **nunca pushea**.
19. **Borrar archivos** en `F:\Proyectos` necesita permiso explícito. Lo que no se puede borrar se mueve a `_to_delete/`.

## Diseño
20. Barrer **todos** los textos del cliente anterior: `grep -rn "Palazzo\|palazzo\|Santo Tom\|4216936\|Balcarce\|Hernandarias\|PalazzoEmblem\|palazzo-emblem"`. Tiene que dar 0 resultados (salvo los docs de `prompts/` o `docs-clonado/`).
21. Los títulos de cada variante y el texto de la portada (`index.html`) también llevan el nombre del cliente.
22. Contraste: texto sobre el color de acción tiene que pasar AA (en Palazzo el naranja necesitó tinta navy encima en vez de blanco).
