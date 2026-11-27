import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

export async function buildImages(source, destination, covers) {
  await mkdir(destination, { recursive: true });
  async function resize(input, name, width, height) {
    const result = await sharp(join(source, input)).resize(width, height)
      .jpeg({ quality: 84, mozjpeg: true }).toFile(join(destination, name));
    return { name, width: result.width, height: result.height };
  }
  const hero = await resize('hero.png', 'hero.jpg', 1600);
  const about = await resize('about.png', 'about.jpg', 900);
  await resize('hero.png', 'og.jpg', 1200, 630);
  const byCover = new Map();
  for (const cover of new Set(covers.filter(Boolean))) {
    const prefix = 'letter-' + cover;
    byCover.set(cover, {
      full: await resize(cover, prefix + '.jpg', 1200, 675),
      thumb: await resize(cover, prefix + '-480.jpg', 480, 270)
    });
  }
  return { hero, about, byCover };
}
