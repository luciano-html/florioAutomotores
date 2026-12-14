/**
 * Genera miniaturas de 540 px de ancho (solo reducción de tamaño) de la primera foto de cada unidad,
 * para que las tarjetas del catálogo no descarguen la versión de 1080 px.
 * Uso: node scripts/miniaturas-tarjetas.js
 * No altera las fotos originales ni genera imágenes nuevas: es la misma foto, más chica.
 */
import { mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const SRC = 'public/vehicles';
const OUT = join(SRC, 'thumbs');
mkdirSync(OUT, { recursive: true });

const files = readdirSync(SRC).filter((f) => /-1\.jpg$/.test(f));
for (const f of files) {
  await sharp(join(SRC, f))
    .resize({ width: 540, withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(join(OUT, f));
  console.log('ok', f);
}
