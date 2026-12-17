import { DealershipConfig } from '../types/vehicle';
import { buildWhatsAppGeneralUrl } from '../utils/whatsapp';

export const mapsUrl = (address: string, city: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address}, ${city}, Argentina`)}`;

/** Mensaje general con el saludo de siempre. */
export const waGeneral = (config: DealershipConfig, text: string) =>
  buildWhatsAppGeneralUrl(config, `Hola ${config.businessName}! ${text}`);

/** Primera foto de una unidad cargada en el repo → miniatura de 540 px (scripts/miniaturas-tarjetas.js). */
export function thumbOf(src: string): string | null {
  return /^\.\/vehicles\/[^/]+-1\.jpg$/.test(src) ? src.replace('./vehicles/', './vehicles/thumbs/') : null;
}
