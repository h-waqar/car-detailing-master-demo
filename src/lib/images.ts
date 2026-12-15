import type { ImageMetadata } from 'astro';

const localImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/*.{webp,jpg,jpeg,png,avif}',
  { eager: true }
);

/**
 * Shared LCP cover hero image transform options so BaseLayout <link rel="preload">
 * and EditorialHero <Image> emit identical responsive srcset and sizes attributes.
 */
export const HERO_IMAGE_OPTS = {
  widths: [480, 768, 1024, 1344] as number[],
  sizes: '(min-width: 1440px) 1376px, (min-width: 1024px) calc(100vw - 64px), (min-width: 640px) calc(100vw - 48px), 100vw',
  format: 'webp' as const,
  quality: 85,
};

/**
 * Resolves config image paths like "/images/apex-hero-touring.webp" to static Astro
 * ImageMetadata from src/assets/images/ so <Image /> optimizes and generates
 * responsive srcset variants. Falls back cleanly to remote URLs or strings.
 */
export function resolveImage(src: string): ImageMetadata | string {
  if (/^https?:\/\//i.test(src)) return src;
  const fileName = src.replace(/^\/?(?:src\/assets\/)?images\//, '');
  const match = localImages[`/src/assets/images/${fileName}`];
  return match ? match.default : src;
}
