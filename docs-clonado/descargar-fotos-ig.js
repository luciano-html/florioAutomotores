/*
 * Descarga las fotos de los posts de @florioautomotores que usa el catálogo.
 * Versión adaptada del script de Palazzo (scripts/descargar-fotos-ig.js), con 2 diferencias:
 *   - SALTEAR_PRIMERA = false: en Florio la slide 1 ya es foto limpia (no hay flyer).
 *   - MANIFEST con los posts de Florio (ver CATALOGO-florio.md).
 *
 * Cómo usarlo:
 *   1. Abrí https://www.instagram.com/florioautomotores/ en Chrome con tu sesión (la grilla, no un post).
 *   2. F12 → Console. Si es la primera vez, escribí A MANO `allow pasting` y Enter.
 *   3. Copiá TODO este archivo (abrilo en VS Code → Ctrl+A → Ctrl+C), pegalo en la consola y dale Enter.
 *      Ojo: se pega el CONTENIDO del archivo, no la ruta.
 *   4. Chrome pide "Permitir descargas múltiples" → Permitir.
 *   5. Al final aparece una tabla con cuántas fotos bajó de cada unidad.
 *   6. Mové los .jpg de Descargas a public/vehicles/ del proyecto.
 *      Si ya había archivos con el mismo nombre en Descargas, Chrome agrega " (1)": borrá los viejos antes.
 *
 * Qué hace: abre cada post desde la grilla sin recargar la página, recorre el carrusel, toma de cada
 * imagen la versión MÁS GRANDE de su srcset (1080 px; el modal muestra 320–480 px), la reduce a 1600 px
 * como máximo (JPEG 86%) y la descarga con el nombre que espera el código.
 * No genera ni edita imágenes: son las fotos originales, como mucho más chicas.
 */
(async () => {
  const PERFIL = 'florioautomotores';
  const SALTEAR_PRIMERA = false; // Palazzo: true (flyer). Florio: false.
  const MAX_FOTOS = 6;
  const MANIFEST = [
    // disponibles
    ['gwm-haval-h6-hev-0km', 'Dg0stAikjJc'],
    ['mercedes-a250-amg-2017', 'DgusHh5kfkt'],
    ['ford-ranger-limited-2018', 'DgdbJDPErOq'],
    ['bmw-125i-sportive-2009', 'Df2_ttGGTMx'],
    ['honda-hrv-ex-2017', 'DgLWGppoOyx'],
    ['peugeot-208-feline-2024', 'Df0QsowGStz'],
    ['toyota-corolla-grs-2021', 'DfCc7RmEezB'],
    ['citroen-c3-feel-2017', 'DfUlG-PoFp-'],
    // vendidos (para mostrar el estado)
    ['toyota-sw4-srx-2018', 'Df5T4aQGTd5'],
    ['toyota-etios-xls-2022', 'DfmhZK5IFA4'],
    ['renault-kwid-zen-2019', 'Df4sEQ-oDAV'],
  ];
  const ONLY = window.__FA_ONLY; // opcional: window.__FA_ONLY = ['honda-hrv-ex-2017'] antes de pegar

  if (!location.pathname.startsWith(`/${PERFIL}`)) {
    console.error(`Abrí https://www.instagram.com/${PERFIL}/ (la grilla) y volvé a pegar el script.`);
    return;
  }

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

  function largest(im) {
    const c = (im.srcset || '')
      .split(',')
      .map((p) => p.trim().split(/\s+/))
      .filter(([u]) => u)
      .map(([u, w]) => ({ u, w: parseInt(w, 10) || 0 }))
      .sort((a, b) => b.w - a.w);
    return c[0]?.u || im.currentSrc || im.src;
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
    return new Promise((r) => c.toBlob(r, 'image/jpeg', 0.86));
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
    const start = SALTEAR_PRIMERA ? 1 : 0;
    const fotos = all.slice(start, start + MAX_FOTOS);
    let n = 0;
    for (const src of fotos) {
      n++;
      save(await toJpeg(src), `${id}-${n}.jpg`);
      await sleep(600);
    }
    report.push({ id, slides: all.length, descargadas: n });
    history.back();
    await sleep(1500);
  }
  console.table(report);
})();
