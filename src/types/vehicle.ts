export type VehicleCategory = 'Auto' | 'SUV' | 'Pick-up' | 'Utilitario';

export type VehicleStatus = 'disponible' | 'reservado' | 'vendido';

export type PriceMode = 'consultar' | 'monto' | 'anticipo';

export type CurrencyCode = 'USD' | 'ARS';

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  version: string;
  category: VehicleCategory;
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

export interface DealershipConfig {
  businessName: string;
  whatsappNumber: string;
  whatsappDisplayPrimary: string;
  whatsappShortUrl: string;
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
  brand: string;
  minYear: number;
  maxKm: number;
  hideSold: boolean;
}
