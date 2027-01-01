import type { ImageMetadata } from 'astro';
import type { ChapterKey } from '../i18n/types';
import { imageAlts } from './alts';
import emptyBowl from './images/placeholder/empty.png';
import grain from './images/placeholder/grain.png';
import concept from './images/chapters/concept.jpg';
import sake from './images/chapters/sake.jpg';
import obanzai from './images/chapters/obanzai-2.jpg';
import riz from './images/chapters/riz.jpg';

export interface SiteImage {
  readonly src: ImageMetadata;
  readonly alt: { readonly ja: string; readonly en: string };
}

// 「空の茶碗が、満ちるまで」の写真。1枚ごとの役割と構図は DESIGN.md の「写真」。
// 【見本】placeholder/ の2枚は枠だけ。章の4枚も、新しい写真が届くまで以前の写真を置いている。
// 写真を替えたら、alts.ts の alt と、切り取る位置 (Chapter.astro) も直す。
export const images = {
  /** 1 空の膳 (4:5)。5 と同じ席、同じ構図 */
  hero: { src: emptyBowl, alt: imageAlts.hero },
  chapters: {
    /** 2 蓋が上がる (3:2) */
    concept: { src: concept, alt: imageAlts.concept },
    /** 3 待つ部屋 (16:9、スマホ 4:5) */
    sake: { src: sake, alt: imageAlts.sake },
    /** 4 選ぶ小鉢 (1:1) */
    obanzai: { src: obanzai, alt: imageAlts.obanzai2 },
    /** 5 満ちた膳 (4:5) */
    riz: { src: riz, alt: imageAlts.riz },
  },
  /** 6 生の米 (3:2)。紙の色の地で撮る */
  shop: { src: grain, alt: imageAlts.grain },
} as const satisfies {
  hero: SiteImage;
  chapters: Record<ChapterKey, SiteImage>;
  shop: SiteImage;
};
