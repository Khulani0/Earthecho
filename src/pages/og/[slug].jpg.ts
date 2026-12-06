import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

/**
 * Share-preview image for every product: /og/<code>.jpg
 *
 * WhatsApp and Facebook want a small 1200 x 630 picture. The original product
 * photos are 1 to 2 MB PNGs, so we build a light JPG at build time: the whole
 * product photo, uncropped, centred on a clean white background (the photos have white backgrounds).
 */
const WIDTH = 1200;
const HEIGHT = 630;
const BACKGROUND = '#FFFFFF';

export const getStaticPaths = (async () => {
  const products = await getCollection('products');
  return products.map((product) => ({
    params: { slug: product.id },
    props: { image: product.data.image },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const file = path.basename(props.image as string);
  const source = await readFile(path.join(process.cwd(), 'src/assets/products', file));
  const photo = await sharp(source)
    .resize({ height: HEIGHT - 40, width: WIDTH - 80, fit: 'inside' })
    .toBuffer();
  const jpg = await sharp({
    create: { width: WIDTH, height: HEIGHT, channels: 3, background: BACKGROUND },
  })
    .composite([{ input: photo, gravity: 'centre' }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(jpg), {
    headers: { 'Content-Type': 'image/jpeg' },
  });
};
