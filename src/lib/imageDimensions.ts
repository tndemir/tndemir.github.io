import { resolve } from 'node:path';
import sharp from 'sharp';

type Dimensions = { width?: number; height?: number };
const dimensions = new Map<string, Promise<Dimensions>>();

export function imageDimensions(slug: string, file: string): Promise<Dimensions> {
  const path = resolve('public', 'media', slug, file);
  const cached = dimensions.get(path);
  if (cached) return cached;

  const result = sharp(path).metadata().then(({ width, height, orientation }) => {
    const rotated = orientation !== undefined && orientation >= 5;
    return rotated ? { width: height, height: width } : { width, height };
  }).catch(() => ({}));
  if (!import.meta.env.DEV) dimensions.set(path, result);
  return result;
}
