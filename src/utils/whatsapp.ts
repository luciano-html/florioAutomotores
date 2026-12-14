import { DealershipConfig, Vehicle } from '../types/vehicle';

export function formatKm(km: number): string {
  return `${km.toLocaleString('es-AR')} km`;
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
      return 'Listo para transferir';
    case 'reservado':
      return 'Reservado';
    case 'vendido':
      return 'Vendido';
  }
}

export function buildWhatsAppVehicleUrl(vehicle: Vehicle, config: DealershipConfig): string {
  const digits = config.whatsappNumber.replace(/\D/g, '') || '5493424216936';
  const priceNote =
    vehicle.priceMode !== 'consultar' && vehicle.priceAmount
      ? ` (${formatVehiclePrice(vehicle)}${vehicle.priceNote ? ` · ${vehicle.priceNote}` : ''})`
      : '';
  const where = vehicle.location ?? config.address;
  const text = `Hola ${config.businessName}! Vi en el catálogo web el ${vehicle.brand} ${vehicle.model} (${vehicle.version} · Año ${vehicle.year} · ${formatKm(vehicle.km)})${priceNote}. ¿Sigue disponible para verlo en ${where}, Santo Tomé?`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppGeneralUrl(
  config: DealershipConfig,
  customText?: string,
  overrideDigits?: string
): string {
  const digits = (overrideDigits ?? config.whatsappNumber).replace(/\D/g, '') || '5493424216936';
  const text =
    customText ??
    `Hola ${config.businessName}! Estuve viendo el catálogo web y quería consultar por los vehículos disponibles, canje o financiación.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
