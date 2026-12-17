/**
 * Capturas del sitio en 375 y 1440 px → docs/capturas/.
 * Uso: npm run build && npm run preview  (en otra terminal)
 *      node scripts/capturas.mjs [http://127.0.0.1:4174]
 * Usa el Chrome instalado (playwright-core no baja navegadores). CHROME=<ruta> para otro.
 */
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const BASE = process.argv[2] ?? 'http://127.0.0.1:4174';
const OUT = 'docs/capturas';
const CHROME = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: CHROME });

for (const width of [375, 1440]) {
  const ctx = await browser.newContext({ viewport: { width, height: width < 600 ? 812 : 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  // recorre la página para que carguen las fotos con loading="lazy"
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/sitio-${width}.png`, fullPage: true });

  await page.locator('.card').first().click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${OUT}/ficha-${width}.png` });
  await page.keyboard.press('Escape');

  await page.goto(`${BASE}/#admin`);
  await page.reload({ waitUntil: 'networkidle' });
  await page.screenshot({ path: `${OUT}/panel-${width}.png`, fullPage: true });
  console.log('ok', width);
  await ctx.close();
}
await browser.close();
