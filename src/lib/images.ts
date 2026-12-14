import type { ImageMetadata } from 'astro';

const localImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/*.{webp,jpg,jpeg,png,avif}',
  { eager: true }
);

/**
 * Shared transform configuration for LCP hero diptych images so
 * BaseLayout <link rel="preload"> and Hero <Image /> emit identical URLs.
 */
export const HERO_IMAGE_OPTS = {
  widths: [640, 1024] as number[],
  format: 'webp' as const,
  quality: 84,
  sizes: '(min-width: 1024px) 44vw, (min-width: 640px) 50vw, 100vw',
};

/**
 * Resolves config image paths like "/images/hero-cabin.webp" to static Astro
 * ImageMetadata from src/assets/images/ so <Image /> optimizes and generates
 * responsive srcset variants. Falls back cleanly to remote URLs or strings.
 */
export function resolveImage(src: string): ImageMetadata | string {
  if (/^https?:\/\//i.test(src)) return src;
  const fileName = src.replace(/^\/?(?:src\/assets\/)?images\//, '');
  const match = localImages[`/src/assets/images/${fileName}`];
  return match ? match.default : src;
}
