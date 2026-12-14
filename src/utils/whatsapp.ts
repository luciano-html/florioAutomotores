import { DealershipConfig, Seller, Vehicle } from '../types/vehicle';

export function formatKm(km: number): string {
  return `${km.toLocaleString('es-AR')} km`;
}

export function isZeroKm(vehicle: Vehicle): boolean {
  return vehicle.condition === '0km';
}

/** "2017 · 105.000 km", o "0 KM" (sin año ni km) en una unidad 0 KM. */
export function formatYearKm(vehicle: Vehicle): string {
  return isZeroKm(vehicle) ? '0 KM' : `${vehicle.year} · ${formatKm(vehicle.km)}`;
}

/** Año para mostrar: en 0 KM no se publica (el año es interno). */
export function formatYear(vehicle: Vehicle): string {
  return isZeroKm(vehicle) ? '0 KM' : String(vehicle.year);
}

export function formatVehiclePrice(vehicle: Vehicle): string {
  if (vehicle.priceMode === 'anticipo' && vehicle.priceAmount) {
    const formatted = vehicle.priceAmount.toLocaleString('es-AR');
    const prefix = vehicle.currency === 'USD' ? `USD ${formatted}` : `$ ${formatted}`;
    return `Entrega ${prefix}`;
  }
  if (vehicle.priceMode === 'monto' && vehicle.priceAmount) {
    const formatted = vehicle.priceAmount.toLocaleString('es-AR');
    return vehicle.currency === 'USD' ? `USD ${formatted}` : `$ ${formatted}`;
  }
  return 'Consultar';
}

export function getStatusLabel(status: Vehicle['status']): string {
  switch (status) {
    case 'disponible':
      return 'Disponible';
    case 'reservado':
      return 'Reservado';
    case 'vendido':
      return 'Vendido';
  }
}

const digitsOf = (phone: string, fallback: string) => phone.replace(/\D/g, '') || fallback.replace(/\D/g, '');

/** Mensaje de consulta por una unidad. Si se pasa un vendedor, va a su WhatsApp y lo saluda por nombre. */
export function buildWhatsAppVehicleUrl(vehicle: Vehicle, config: DealershipConfig, seller?: Seller): string {
  const digits = digitsOf(seller?.phone ?? config.whatsappNumber, config.sellers[0]?.phone ?? '');
  const priceNote =
    vehicle.priceMode !== 'consultar' && vehicle.priceAmount
      ? ` (${formatVehiclePrice(vehicle)}${vehicle.priceNote ? ` · ${vehicle.priceNote}` : ''})`
      : '';
  const where = vehicle.location ?? config.address;
  const greeting = seller ? `Hola ${seller.name.split(' ')[0]}!` : `Hola ${config.businessName}!`;
  const data = isZeroKm(vehicle) ? `${vehicle.version} · 0 KM` : `${vehicle.version} · Año ${vehicle.year} · ${formatKm(vehicle.km)}`;
  const text = `${greeting} Vi en el catálogo web de ${config.businessName} el ${vehicle.brand} ${vehicle.model} (${data})${priceNote}. ¿Sigue disponible para verlo en ${where}, ${config.city}?`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppGeneralUrl(
  config: DealershipConfig,
  customText?: string,
  overrideDigits?: string
): string {
  const digits = digitsOf(overrideDigits ?? config.whatsappNumber, config.sellers[0]?.phone ?? '');
  const text =
    customText ??
    `Hola ${config.businessName}! Estuve viendo el catálogo web y quería consultar por los 0 KM y usados disponibles, canje o financiación.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
