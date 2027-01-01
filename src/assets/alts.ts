import type { Lang } from '../i18n/types';

export type AltText = Readonly<Record<Lang, string>>;

/** 画像の alt (ja / en) */
export const imageAlts = {
  hero: { ja: '炊きあがりを待つ、空の茶碗', en: 'An empty rice bowl, waiting for the rice to cook' },
  grain: { ja: '炊く前の米', en: 'Uncooked rice' },
  concept: { ja: '湯気を上げる釜', en: 'A rice pot giving off steam' },
  sake: { ja: 'カウンターに置かれたグラスの酒', en: 'A glass of sake set on the counter' },
  obanzai2: { ja: 'ローストビーフや旬菜を小鉢で仕立てたおばんざい', en: 'Obanzai in small bowls, including roast beef and seasonal vegetables' },
  riz: { ja: 'お膳に揃えた炊きたてのご飯と汁、梅干し', en: 'A tray set with freshly cooked rice, a pot of soup and a pickled plum' },
} as const satisfies Record<string, AltText>;
