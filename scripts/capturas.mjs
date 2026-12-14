/**
 * Capturas de la demo en 375 y 1440 px → docs/capturas/.
 * Uso: npm run build && npx vite preview --port 4173 --strictPort  (en otra terminal)
 *      node scripts/capturas.mjs [http://127.0.0.1:4173]
 * Usa el Chrome instalado (playwright-core no baja navegadores). CHROME=<ruta> para otro.
 */
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const BASE = process.argv[2] ?? 'http://127.0.0.1:4173';
const OUT = 'docs/capturas';
const CHROME = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PAGES = ['index', 'v2', 'v3', 'v4', 'ventajas'];
const WIDTHS = [375, 1440];

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: CHROME });

for (const width of WIDTHS) {
  const ctx = await browser.newContext({ viewport: { width, height: width < 600 ? 812 : 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  for (const name of PAGES) {
    await page.goto(`${BASE}/${name === 'index' ? '' : `${name}.html`}`, { waitUntil: 'networkidle' });
    // recorre la página para que carguen las fotos con loading="lazy"
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(800);
    await page.screenshot({ path: `${OUT}/${name}-${width}.png`, fullPage: true });

    if (name.startsWith('v')  && name !== 'ventajas') {
      // hero de cada destacado (encuadre por unidad)
      const markers = page.locator('.vx-marker');
      const n = await markers.count();
      for (let i = 0; i < n; i++) {
        await markers.nth(i).click();
        await page.waitForTimeout(900);
        await page.locator('.vx-hero').screenshot({ path: `${OUT}/${name}-${width}-hero-${i + 1}.png` });
      }
      // ficha de la primera tarjeta
      await page.locator('.vx-card-media').first().click();
      await page.waitForTimeout(700);
      await page.screenshot({ path: `${OUT}/${name}-${width}-ficha.png` });
      await page.keyboard.press('Escape');
    }
    console.log('ok', name, width);
  }
  await ctx.close();
}
await browser.close();
