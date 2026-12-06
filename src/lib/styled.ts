import { getCollection } from 'astro:content';

/** Just the file name, from a bare name or a CMS path. */
const base = (v: string) => v.split(/[\\/]/).pop()!.toLowerCase();

/**
 * Which gallery pictures the owner marked "Styled image" in Pages CMS.
 * Anywhere the site reuses one of these pictures it shows a small "Styled image" tag.
 */
export async function styledFiles(): Promise<Set<string>> {
  const items = await getCollection('gallery');
  return new Set(
    items.filter((g) => g.data.imageType === 'Styled image').map((g) => base(g.data.image)),
  );
}

export const isStyled = (set: Set<string>, file: string) => set.has(base(file));
