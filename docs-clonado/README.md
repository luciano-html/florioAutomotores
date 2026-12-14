# Kit de clonado: catálogo web para Florio Automotores

Base: `F:\Proyectos\PabloPalazzoAutomotores` (portada + variantes v2, v3 y v4 + página de ventajas).
Cliente nuevo: [@florioautomotores](https://www.instagram.com/florioautomotores/): 0 KM y usados, Santa Fe capital.

## Qué hay acá

| Archivo | Para qué |
|---|---|
| `PROMPT.md` | El prompt para pegar en Claude CLI. Arranca con grill-me, clona, rebrandea, te pide las fotos y verifica. |
| `BRIEF-florio.md` | Datos reales del negocio: locales, 3 vendedores con WhatsApp, colores del logo y tono. |
| `CATALOGO-florio.md` | 8 unidades disponibles + vendidas, con datos del caption y código de post. |
| `descargar-fotos-ig.js` | Script de consola para bajar las fotos (configurado para Florio, en 1080 px, sin saltear la slide 1). |
| `LECCIONES-palazzo.md` | Todo lo que salió mal con Palazzo y cómo evitarlo. |
| `referencias/` | Capturas del perfil, del cartel del local y del logo "FA". |

## Pasos

1. (Opcional) Creá el repo vacío `luciano-html/florioAutomotores` en GitHub.
2. Abrí una terminal en `F:\Proyectos\florioAutomotores`, corré `claude` y pegá el contenido de `PROMPT.md` (lo que está debajo de la línea).
3. Respondé las preguntas del grill-me.
4. Cuando Claude CLI frene para las fotos:
   - Chrome → `instagram.com/florioautomotores/` → F12 → Console;
   - escribí `allow pasting` a mano y Enter;
   - abrí `descargar-fotos-ig.js` en VS Code → Ctrl+A → Ctrl+C → pegá en la consola → Enter;
   - permití las descargas múltiples;
   - mové los JPG de Descargas a `public\vehicles\` y avisale.
5. Revisá el resultado, commiteá lo que falte y pusheá vos: `git push -u origin main`.

## Pendientes con el cliente

- Horarios de atención.
- Ubicación exacta de Monseñor Zaspe 3556 (la coordenada es aproximada).
- Año de la GWM Haval H6 0 KM.
- Qué WhatsApp recibe las consultas de la web (hay 3 vendedores).
