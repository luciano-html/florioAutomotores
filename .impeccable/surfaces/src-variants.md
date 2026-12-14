---
version: 1
slug: "src-variants"
primary_target: "src/variants/shared/VariantApp.tsx"
related_targets: ["src/variants/shared/VariantCard.tsx", "src/components/VehicleModal.tsx", "src/components/ShowroomMap.tsx", "src/variants/v2/v2.css", "src/variants/v3/v3.css", "src/variants/v4/v4.css"]
---

# Surface Brief: Catálogo web y panel de gestión — Florio Automotores

## Scope & Mode
- **Primary target:** `src/variants/shared/VariantApp.tsx`: catálogo público (`Persuade`) + panel `#admin` (`Operate`), con tres pieles (v2, v3, v4). Clonado de la demo anterior y rebrandeado a Florio.
- **Build path:** `code` (`.impeccable/config.json`).

## Direction contract

THESIS: Sumar a los tres `wa.link` de la bio de `@florioautomotores` una vidriera propia de los dos locales de Santa Fe, donde el comprador separa 0 KM de usados, ve las fotos reales y elige con qué vendedor hablar.

OWN-WORLD: Los colores del monograma "FA" con roles fijos: rojo `#c41a1e` para la acción, verde `#1f7a35` (Florio oscurecido para AA) para WhatsApp y "Disponible", azul `#1f3c78` para la estructura, blanco de marca. Montserrat para la marca; cada propuesta conserva su familia. Ningún estado depende solo del color.

STORY: El comprador entra desde Instagram o Google, reconoce el "FA", filtra "0 KM" o "Usados", abre la ficha, recorre las fotos y toca a Agustín, Nicolás o Felipe para escribirle con la unidad y el local ya escritos.

FIRST VIEWPORT: Barra con el emblema "FA" y `FLORIO / Automotores · Santa Fe`, hero de la GWM Haval H6 0 KM con el chip "0 KM · Entrega inmediata" y "Conocé más".

FORM: Rebrand estructural sobre las variantes v2, v3 y v4 de la demo base (pinned).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance (todas las fotos son de `@florioautomotores`).
