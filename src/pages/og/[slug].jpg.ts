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
 * product photo, uncropped, centred on a clean white background (the photos have white backgrounds),
 * with the Earthecho logo and name along the top.
 */
const WIDTH = 1200;
const HEIGHT = 630;
const BACKGROUND = '#FFFFFF';
const LOGO_HEIGHT = 56;
const BAND = 96; // space kept clear along the top for the logo

// The logo, trimmed of its margin, as a small PNG.
const logo = sharp(path.join(process.cwd(), 'public/logo.svg'), { density: 300 })
  .resize({ height: LOGO_HEIGHT })
  .png()
  .toBuffer();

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
  const { data: photo, info: photoInfo } = await sharp(source)
    .trim({ threshold: 14 })
    .resize({ height: HEIGHT - BAND - 24, width: WIDTH - 80, fit: 'inside' })
    .toBuffer({ resolveWithObject: true });
  const jpg = await sharp({
    create: { width: WIDTH, height: HEIGHT, channels: 3, background: BACKGROUND },
  })
    .composite([
      { input: await logo, left: 48, top: 28 },
      { input: photo, left: Math.round((WIDTH - photoInfo.width) / 2), top: BAND + Math.round((HEIGHT - BAND - 12 - photoInfo.height) / 2) },
    ])
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(jpg), {
    headers: { 'Content-Type': 'image/jpeg' },
  });
};
