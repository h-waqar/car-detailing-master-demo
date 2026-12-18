import type { ImageMetadata } from 'astro';

const localImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/*.{webp,jpg,jpeg,png,avif}',
  { eager: true }
);

/**
 * Shared LCP hero transform options so BaseLayout preload and Hero <Image />
 * emit identical optimized WebP URLs capped to the max-w-7xl layout width.
 */
export const HERO_IMAGE_OPTS = {
  widths: [720, 960, 1200] as number[],
  format: 'webp' as const,
  quality: 84,
  sizes: '(min-width: 1280px) 720px, (min-width: 1024px) 58vw, calc(100vw - 32px)',
};

export function resolveImage(src: string): ImageMetadata | string {
  if (/^https?:\/\//i.test(src)) return src;
  const fileName = src.replace(/^\/?(?:src\/assets\/)?images\//, '');
  const match = localImages[`/src/assets/images/${fileName}`];
  return match ? match.default : src;
}
