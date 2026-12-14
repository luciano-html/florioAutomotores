/*
 * Descarga las fotos limpias de los posts de @automotores.pablopalazzo
 * que usa el catálogo (src/data/initialVehicles.ts).
 *
 * Cómo usarlo:
 *   1. Abrí https://www.instagram.com/automotores.pablopalazzo/ en Chrome con tu sesión.
 *   2. F12 → Console → pegá TODO este archivo y Enter.
 *   3. Chrome va a pedir "Permitir descargas múltiples" → Permitir.
 *   4. Los JPG caen en Descargas con el nombre final (ej. vw-amarok-comfortline-2022-1.jpg).
 *      Movelos a public/vehicles/ y listo.
 *
 * Qué hace: abre cada post desde la grilla (sin recargar), recorre el carrusel,
 * saltea la slide 1 (flyer con texto), toma hasta 6 fotos limpias, las achica a
 * 1600 px del lado mayor (JPEG 84%) y las descarga con el nombre que espera el código.
 * No genera ni edita imágenes: son las fotos originales, solo redimensionadas.
 */
(async () => {
  const DRY_RUN = window.__PP_DRY_RUN === true; // true = solo cuenta, no descarga
  const MAX_FOTOS = 6;
  const MANIFEST = [
    ['vw-amarok-comfortline-2022', 'Dgvmhe7EfqR'],
    ['ford-ranger-xls-2022', 'DgLm45oH9Ti'],
    ['toyota-hilux-dx-2024', 'DgNZthloFn4'],
    ['mercedes-190e-1986', 'DfiP1BLHw7L'],
    ['vw-suran-comfortline-2018', 'DgtBvw4EdCR'],
    ['vw-suran-highline-2016', 'DgQKoKkIFQy'],
    ['citroen-berlingo-2020', 'DgQtCzbIPgj'],
    ['renault-kangoo-2015', 'DgbAO47oNtr'],
    ['toyota-hilux-sr-2026', 'DgI0lD2H_We'],
    ['nissan-frontier-2018', 'DgK2zI4n8Rr'],
    ['ford-ecosport-2018', 'Dffx9eCoMfC'],
  ];
  const ONLY = window.__PP_ONLY; // opcional: ['renault-kangoo-2015'] para bajar uno solo

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const label = (b) => b.getAttribute('aria-label') || b.querySelector('svg')?.getAttribute('aria-label') || '';
  const report = [];

  async function findPostLink(code) {
    for (let i = 0; i < 40; i++) {
      const a = document.querySelector(`a[href*="/p/${code}/"]`);
      if (a) return a;
      window.scrollBy(0, 1400);
      await sleep(900);
    }
    return null;
  }

  async function waitForPost() {
    for (let i = 0; i < 20; i++) {
      const art = document.querySelector('div[role="dialog"] article');
      if (art && [...art.querySelectorAll('img')].some((im) => im.complete && im.getBoundingClientRect().width > 200)) {
        await sleep(600);
        return;
      }
      await sleep(500);
    }
  }

  // El modal muestra una versión chica (320–480 px); el srcset trae hasta 1080 px.
  function largest(im) {
    const candidates = (im.srcset || '')
      .split(',')
      .map((part) => part.trim().split(/\s+/))
      .filter(([url]) => url)
      .map(([url, w]) => ({ url, w: parseInt(w, 10) || 0 }))
      .sort((a, b) => b.w - a.w);
    return candidates[0]?.url || im.currentSrc || im.src;
  }

  async function collectCarousel() {
    const dlg = document.querySelector('div[role="dialog"] article') || document.querySelector('article');
    const urls = [];
    const seen = new Set();
    const grab = () => {
      dlg.querySelectorAll('img').forEach((im) => {
        const r = im.getBoundingClientRect();
        const src = largest(im);
        const key = src.split('?')[0];
        if (src.includes('fbcdn') && r.width > 200 && !seen.has(key)) {
          seen.add(key);
          urls.push(src);
        }
      });
    };
    for (let i = 0; i < 20; i++) {
      grab();
      const next = [...dlg.querySelectorAll('button')].find((b) => /siguiente|next/i.test(label(b)));
      if (!next) break;
      next.click();
      await sleep(750);
    }
    grab();
    return urls;
  }

  async function toJpeg(src) {
    const blob = await fetch(src, { mode: 'cors' }).then((r) => r.blob());
    const bm = await createImageBitmap(blob);
    const scale = Math.min(1, 1600 / Math.max(bm.width, bm.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bm.width * scale);
    c.height = Math.round(bm.height * scale);
    c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height);
    return new Promise((r) => c.toBlob(r, 'image/jpeg', 0.84));
  }

  function save(blob, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  }

  for (const [id, code] of MANIFEST) {
    if (ONLY && !ONLY.includes(id)) continue;
    const link = await findPostLink(code);
    if (!link) { report.push({ id, error: 'post no encontrado en la grilla' }); continue; }
    link.click();
    await waitForPost();
    let all = await collectCarousel();
    if (all.length < 2) { await sleep(2500); all = await collectCarousel(); }
    const clean = all.slice(1, 1 + MAX_FOTOS); // slide 1 = flyer con texto
    let n = 0;
    for (const src of clean) {
      n++;
      if (!DRY_RUN) {
        save(await toJpeg(src), `${id}-${n}.jpg`);
        await sleep(600);
      }
    }
    report.push({ id, slides: all.length, descargadas: DRY_RUN ? 0 : n, limpias: clean.length });
    history.back();
    await sleep(1500);
  }
  console.table(report);
  window.__PP_REPORT = report;
  return report;
})();
