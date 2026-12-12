import type { ImageMetadata } from 'astro';

const localImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/*.{webp,jpg,jpeg,png,avif}',
  { eager: true }
);

/**
 * Resolves config image paths like "/images/hero.webp" to static Astro
 * ImageMetadata from src/assets/images/ so <Image /> optimizes and generates
 * responsive srcset variants. Falls back cleanly to remote URLs or strings.
 */
export function resolveImage(src: string): ImageMetadata | string {
  if (/^https?:\/\//i.test(src)) return src;
  const fileName = src.replace(/^\/?(?:src\/assets\/)?images\//, '');
  const match = localImages[`/src/assets/images/${fileName}`];
  return match ? match.default : src;
}
