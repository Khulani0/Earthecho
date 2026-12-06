import type { CollectionEntry } from 'astro:content';
import { productSpecs } from '../config';

export interface Specs {
  size?: string;
  weightKg?: number;
}

/** Size and weight for a piece. Anything unknown stays undefined (nothing is invented). */
export function getSpecs(code: string, dimensions?: string): Specs {
  const extra = productSpecs[code.toUpperCase()] ?? {};
  const size = (extra.size ?? dimensions ?? '').trim();
  const weight =
    typeof extra.weightKg === 'number' && extra.weightKg > 0 ? extra.weightKg : undefined;
  return { size: size || undefined, weightKg: weight };
}

/** "18 kg", "7.5 kg". */
export function formatWeight(kg: number): string {
  return `${Number.isInteger(kg) ? kg : kg.toFixed(1).replace(/\.0$/, '')} kg`;
}

/** What is still missing, per piece, so the owner knows what to measure. */
export function missingSpecs(products: CollectionEntry<'products'>[]) {
  return products
    .map((p) => {
      const s = getSpecs(p.data.code, p.data.dimensions);
      const missing = [!s.size && 'size', s.weightKg === undefined && 'weight'].filter(
        Boolean,
      ) as string[];
      return { code: p.data.code, name: p.data.name, missing };
    })
    .filter((r) => r.missing.length > 0);
}
