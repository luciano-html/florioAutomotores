import { DealershipConfig, Vehicle, VehicleCategory } from '../../types/vehicle';
import { buildWhatsAppGeneralUrl } from '../../utils/whatsapp';

export type NavSectionId = 'catalogo' | 'marcas' | 'financiacion' | 'sucursales' | 'contacto';

export interface NavLinkItem {
  id: string;
  label: string;
  /** texto chico a la derecha (ej. cantidad de unidades) */
  meta?: string;
  href?: string;
  external?: boolean;
  /** acción interna (filtros, scroll) */
  action?: NavAction;
  /** si tiene detail, el ítem es un acordeón ▾ */
  detail?: { lines: string[]; links: { label: string; href: string }[] };
}

export type NavAction =
  | { type: 'category'; category: 'Todas' | VehicleCategory }
  | { type: 'brand'; brand: string }
  | { type: 'sold' }
  | { type: 'scroll'; target: string };

export interface NavSection {
  id: NavSectionId;
  label: string;
  links: NavLinkItem[];
}

export const NAV_ORDER: { id: NavSectionId; label: string }[] = [
  { id: 'catalogo', label: 'Catálogo' },
  { id: 'marcas', label: 'Marcas' },
  { id: 'financiacion', label: 'Financiación y Canje' },
  { id: 'sucursales', label: 'Sucursales' },
  { id: 'contacto', label: 'Contacto' },
];

const mapsUrl = (address: string, city: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address}, ${city}, Argentina`)}`;

export function buildNavSections(vehicles: Vehicle[], config: DealershipConfig): NavSection[] {
  const brandCount = new Map<string, number>();
  vehicles.forEach((v) => brandCount.set(v.brand, (brandCount.get(v.brand) ?? 0) + 1));
  const brands = Array.from(brandCount.entries()).sort((a, b) => a[0].localeCompare(b[0], 'es'));

  const wa = (text: string) => buildWhatsAppGeneralUrl(config, text);
  const hi = `Hola ${config.businessName}!`;

  return [
    {
      id: 'catalogo',
      label: 'Catálogo',
      links: [
        { id: 'autos', label: 'Autos', action: { type: 'category', category: 'Auto' } },
        { id: 'suv', label: 'SUV', action: { type: 'category', category: 'SUV' } },
        { id: 'pickups', label: 'Pick-ups', action: { type: 'category', category: 'Pick-up' } },
        { id: 'utilitarios', label: 'Utilitarios', action: { type: 'category', category: 'Utilitario' } },
        { id: 'todo', label: 'Ver todo', action: { type: 'category', category: 'Todas' } },
        { id: 'vendidos', label: 'Vendidos recientes', action: { type: 'sold' } },
      ],
    },
    {
      id: 'marcas',
      label: 'Marcas',
      links: brands.map(([brand, n]) => ({
        id: `brand-${brand}`,
        label: brand,
        meta: `${n} ${n === 1 ? 'unidad' : 'unidades'}`,
        action: { type: 'brand', brand } as NavAction,
      })),
    },
    {
      id: 'financiacion',
      label: 'Financiación y Canje',
      links: [
        {
          id: 'entrega',
          label: 'Entrega del 50% y el resto en cuotas',
          href: wa(`${hi} Quería consultar por la entrega del 50% y el resto en cuotas.`),
          external: true,
        },
        {
          id: 'canje',
          label: 'Tomamos tu usado',
          href: wa(`${hi} Quería cotizar mi usado para dejarlo como parte de pago.`),
          external: true,
        },
        {
          id: 'consignacion',
          label: 'Consignaciones',
          href: wa(`${hi} Quería consultar cómo funciona la consignación para vender mi auto.`),
          external: true,
        },
        { id: 'wa', label: 'Consultar por WhatsApp', href: wa(`${hi} Quería hacer una consulta.`), external: true },
      ],
    },
    {
      id: 'sucursales',
      label: 'Sucursales',
      links: [
        ...config.branches.map((b) => ({
          id: `branch-${b.id}`,
          label: b.address,
          detail: {
            lines: [`${b.name} · ${config.city}`, config.hoursSchedule],
            links: [{ label: 'Cómo llegar', href: mapsUrl(b.address, config.city) }],
          },
        })),
        { id: 'mapa', label: 'Ver mapa', action: { type: 'scroll', target: 'sucursal' } as NavAction },
      ],
    },
    {
      id: 'contacto',
      label: 'Contacto',
      links: [
        {
          id: 'whatsapp',
          label: `WhatsApp ${config.whatsappDisplayPrimary}`,
          href: wa(`${hi} Quería hacer una consulta.`),
          external: true,
        },
        { id: 'instagram', label: config.instagramHandle, href: config.instagramUrl, external: true },
      ],
    },
  ];
}
