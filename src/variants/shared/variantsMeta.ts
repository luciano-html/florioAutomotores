export type VariantId = 'v2' | 'v3' | 'v4';

export interface VariantMeta {
  id: VariantId;
  name: string;
  href: string;
  /** track = riel horizontal; stack = slides apilados con transición propia */
  heroMode: 'track' | 'stack';
  /** los textos del hero entran subiendo y escalonados al cambiar de auto */
  textRise?: boolean;
}

export const VARIANTS: VariantMeta[] = [
  { id: 'v3', name: 'Ingeniería / tech', href: './v3.html', heroMode: 'stack', textRise: true },
  { id: 'v2', name: 'Claridad corporativa', href: './v2.html', heroMode: 'track' },
  { id: 'v4', name: 'Premium geométrico', href: './v4.html', heroMode: 'stack' },
];
