export type VehicleCategory = 'Auto' | 'SUV' | 'Pick-up' | 'Utilitario';

export type VehicleStatus = 'disponible' | 'reservado' | 'vendido';

export type PriceMode = 'consultar' | 'monto' | 'anticipo';

export type CurrencyCode = 'USD' | 'ARS';

/** 0 KM se muestra con badge "0 KM" en lugar del año y el kilometraje. */
export type VehicleCondition = '0km' | 'usado';

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  version: string;
  category: VehicleCategory;
  condition: VehicleCondition;
  /** En 0 KM es interno (orden y filtro); no se muestra. */
  year: number;
  km: number;
  priceMode: PriceMode;
  currency: CurrencyCode;
  priceAmount?: number;
  priceNote?: string;
  status: VehicleStatus;
  /** 1-based position in portada Destacados; null if not highlighted */
  featuredRank: number | null;
  transmission: 'Manual' | 'Automática';
  fuel: 'Nafta' | 'Diésel' | 'Híbrido' | 'Nafta / GNC';
  color: string;
  description: string;
  highlights: string[];
  images: string[];
  /** Sucursal donde está la unidad (ej. 'Hernandarias 2144') */
  location?: string;
  instagramPostUrl?: string;
  createdAt: string;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  coords: [number, number];
}

export interface Seller {
  id: string;
  name: string;
  /** Formato wa.me: 549 + área + número */
  phone: string;
  display: string;
}

export interface DealershipConfig {
  businessName: string;
  /** WhatsApp de los botones generales (barra, hero, financiación) */
  whatsappNumber: string;
  whatsappDisplayPrimary: string;
  whatsappShortUrl: string;
  /** Vendedores: la ficha de cada unidad muestra los tres para elegir */
  sellers: Seller[];
  /** Vacío si el negocio no publica línea fija */
  landlinePhone: string;
  landlineDisplay: string;
  /** Dirección principal (primera sucursal) */
  address: string;
  city: string;
  branches: Branch[];
  hoursSchedule: string;
  servicesSummary: string;
  experienceNote: string;
  instagramUrl: string;
  instagramHandle: string;
}

export interface CatalogFilters {
  query: string;
  category: 'Todas' | VehicleCategory;
  condition: 'Todos' | VehicleCondition;
  brand: string;
  minYear: number;
  maxKm: number;
  hideSold: boolean;
}
