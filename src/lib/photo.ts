import type { ImageMetadata } from 'astro';

/** 冒頭の写真の、画面の中での幅（img の sizes）。preload と <Picture> で同じ値を使う。 */
export const HERO_SIZES = '(max-width: 900px) 100vw, min(50vw, 880px)';

/**
 * 枠を覆うように切り取る写真の sizes。枠より横長の写真は、枠の幅より大きく描かれるので、その分を掛ける。
 * ratio は枠の縦横比、phone と pc は枠の幅（vw）、max は PC での枠の幅の上限（px）。
 */
export function coverSizes(src: ImageMetadata, ratio: number, { phone, pc, max }: { phone: number; pc: number; max: number }): string {
  const scale = Math.max(1, src.width / src.height / ratio);
  const round = (n: number) => Math.ceil(n * scale);
  return `(max-width: 900px) ${round(phone)}vw, min(${round(pc)}vw, ${round(max)}px)`;
}

/** 用意する写真の幅。元の写真より大きくはしない。 */
export function photoWidths(src: ImageMetadata): number[] {
  return [480, 800, 1200, 1600, 2200].filter((w) => w < src.width).concat(Math.min(src.width, 2400));
}
