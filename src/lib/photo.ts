import type { ImageMetadata } from 'astro';

/** 冒頭の写真の、画面の中での幅（img の sizes）。preload と <Picture> で同じ値を使う。 */
export const HERO_SIZES = 'max(100vw, 178vh)';

/** 用意する写真の幅。元の写真より大きくはしない。 */
export function photoWidths(src: ImageMetadata): number[] {
  return [480, 800, 1200, 1600, 2200].filter((w) => w < src.width).concat(Math.min(src.width, 2400));
}
