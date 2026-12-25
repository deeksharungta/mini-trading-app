import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { readPicture } from '../public-page';

// Twice the size of a news card, so it stays sharp on a phone.
const SIZE = { width: 640, height: 360 };
const MAX_PIXELS = 50_000_000;
// Room for the 8 pictures of each of the 20 stocks, and older ones still on someone's screen.
const MAX_PICTURES = 400;

// An SVG can hold much more than a picture.
sharp.block({ operation: ['VipsForeignLoadSvg'] });

const pictures = new Map<string, Buffer>();

export const findSavedPicture = (id: string) => pictures.get(id);

// Keeps a small copy of a picture, and returns where this server sends it from.
export async function savePicture(address: string) {
  const id = createHash('sha256').update(address).digest('hex').slice(0, 32);
  const picture = pictures.get(id) ?? (await shrink(await readPicture(address)));
  // Saving it again moves it to the end, so the first one is the longest unused.
  pictures.delete(id);
  pictures.set(id, picture);
  const [oldest] = pictures.keys();
  if (oldest && pictures.size > MAX_PICTURES) pictures.delete(oldest);
  return `/news-pictures/${id}`;
}

const shrink = (picture: Buffer) =>
  sharp(picture, { limitInputPixels: MAX_PIXELS })
    .rotate()
    .resize({ ...SIZE, withoutEnlargement: true })
    // A see-through picture would show the logo behind it.
    .flatten({ background: 'white' })
    .webp({ quality: 70 })
    .toBuffer();
