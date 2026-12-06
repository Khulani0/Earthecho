import type { CollectionEntry } from 'astro:content';
import { productSpecs } from '../config';

export interface Specs {
  /** The size as the owner first wrote it, for example "40 × 50 cm". */
  size?: string;
  heightCm?: number;
  /** The widest point of the piece. */
  widthCm?: number;
  weightKg?: number;
}

const positive = (n: unknown): number | undefined =>
  typeof n === 'number' && n > 0 ? n : undefined;

/**
 * Size and weight for a piece. Measured numbers entered in Pages CMS (Height,
 * Widest width, Weight) are used when present; anything unknown stays undefined,
 * so nothing is ever invented. src/config.ts `productSpecs` can override a piece.
 */
export function getSpecs(data: {
  code: string;
  dimensions?: string;
  heightCm?: number;
  widestWidthCm?: number;
  weightKg?: number;
}): Specs {
  const extra = productSpecs[data.code.toUpperCase()] ?? {};
  const size = (extra.size ?? data.dimensions ?? '').trim();
  return {
    size: size || undefined,
    heightCm: positive(data.heightCm),
    widthCm: positive(data.widestWidthCm),
    weightKg: positive(extra.weightKg) ?? positive(data.weightKg),
  };
}

/** "18 kg", "7.5 kg". */
export function formatWeight(kg: number): string {
  return `${Number.isInteger(kg) ? kg : kg.toFixed(1).replace(/\.0$/, '')} kg`;
}

/** "68 cm", "27.5 cm". */
export function formatCm(cm: number): string {
  return `${Number.isInteger(cm) ? cm : cm.toFixed(1).replace(/\.0$/, '')} cm`;
}

/** What is still missing, per piece, so the owner knows what to measure. */
export function missingSpecs(products: CollectionEntry<'products'>[]) {
  return products
    .map((p) => {
      const s = getSpecs(p.data);
      const missing = [
        s.heightCm === undefined && 'height',
        s.widthCm === undefined && 'widest width',
        s.weightKg === undefined && 'weight',
      ].filter(Boolean) as string[];
      return { code: p.data.code, name: p.data.name, missing };
    })
    .filter((r) => r.missing.length > 0);
}
