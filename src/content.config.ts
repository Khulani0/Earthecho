import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

import { productCategories } from './config';

/**
 * The `products` catalogue. Each product is a Markdown file in
 * `src/content/products/`, edited by the owner through the Git-based CMS
 * (Phase 4). Fields below are what the CMS form writes.
 *
 * Images are referenced by filename only (e.g. `sm1.png`); the actual files
 * live in `src/assets/products/` and are optimised at build time. Missing
 * images fall back to a "photo coming soon" tile so the site always builds.
 */
const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    code: z.string(),
    name: z.string(),
    category: z.enum(productCategories),
    dimensions: z.string(),
    // Measured numbers (optional). Shown on the product page once entered.
    heightCm: z.number().positive().optional(),
    widestWidthCm: z.number().positive().optional(),
    weightKg: z.number().positive().optional(),
    price: z.number(),
    description: z.string(),
    image: z.string(),
    altImages: z.array(z.string()).default([]),
    // Garden scenes made from the real photo. Always labelled as styled images.
    styledImages: z.array(z.string()).default([]),
    inStock: z.boolean().default(true),
    featured: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

/**
 * The `gallery` — lifestyle photos of Earthecho pieces styled in gardens and
 * homes. Managed by the owner through the CMS (image + optional caption).
 */
const gallery = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/gallery' }),
  schema: z.object({
    image: z.string(),
    caption: z.string().default(''),
    // 'Styled image' pictures are labelled as such wherever they appear.
    imageType: z.enum(['Photograph', 'Styled image']).default('Photograph'),
    // Optional: the code of the piece the picture shows (for example SM1). The
    // gallery then links the picture to that piece's page.
    product: z.string().optional(),
    order: z.number().default(0),
  }),
});

/**
 * The `reviews`: real Google reviews, added one by one by the owner in the CMS.
 * While this folder has no entries, the reviews section stays hidden. There is
 * deliberately no star rating or review count: only the words a customer wrote.
 */
const reviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reviews' }),
  schema: z.object({
    name: z.string(),
    text: z.string(),
    date: z.string().default(''),
    link: z.string().url().optional(),
  }),
});

export const collections = { products, gallery, reviews };
