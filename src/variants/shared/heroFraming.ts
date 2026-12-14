import { Vehicle } from '../../types/vehicle';

/**
 * Las fotos de Instagram son verticales 4:5. Para el hero apaisado se elige, por unidad,
 * la foto que mejor aguanta el recorte y la altura del encuadre (object-position).
 * Se mantiene acá y no en los datos para no depender de lo que haya en localStorage.
 */
const FRAMING: Record<string, { index: number; position: string }> = {
  'gwm-haval-h6-hev-0km': { index: 0, position: '50% 58%' },
  'mercedes-a250-amg-2017': { index: 0, position: '50% 54%' },
  'ford-ranger-limited-2018': { index: 0, position: '50% 52%' },
  'bmw-125i-sportive-2009': { index: 0, position: '50% 62%' },
};

const DEFAULT_FRAMING = { index: 0, position: '50% 62%' };

export function getHeroFraming(vehicle: Vehicle): { src: string; position: string } {
  const f = FRAMING[vehicle.id] ?? DEFAULT_FRAMING;
  const src = vehicle.images[f.index] ?? vehicle.images[0] ?? '';
  return { src, position: f.position };
}
