import { Vehicle } from '../../types/vehicle';

/**
 * Las fotos de Instagram son verticales 4:5. Para el hero apaisado se elige, por unidad,
 * la foto que mejor aguanta el recorte y la altura del encuadre (object-position).
 * Se mantiene acá y no en los datos para no depender de lo que haya en localStorage.
 */
const FRAMING: Record<string, { index: number; position: string }> = {
  'vw-amarok-comfortline-2022': { index: 1, position: '50% 44%' },
  'ford-ranger-xls-2022': { index: 0, position: '50% 54%' },
  'toyota-hilux-dx-2024': { index: 1, position: '50% 54%' },
  'mercedes-190e-1986': { index: 0, position: '50% 45%' },
};

const DEFAULT_FRAMING = { index: 0, position: '50% 48%' };

export function getHeroFraming(vehicle: Vehicle): { src: string; position: string } {
  const f = FRAMING[vehicle.id] ?? DEFAULT_FRAMING;
  const src = vehicle.images[f.index] ?? vehicle.images[0] ?? './vehicles/corolla-cross-2025-1.jpg';
  return { src, position: f.position };
}
