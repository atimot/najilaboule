export type Lang = 'ja' | 'en';

export interface TitledText {
  title: string;
  body: string;
}

/** お店の案内の 1 行 (項目名と内容) */
export interface Fact {
  label: string;
  value: string;
}

/** 章の並び = ページの上から下。index.astro はこの順に描く。キーはセクションの id (#concept など) */
export const CHAPTER_KEYS = ['concept', 'sake', 'obanzai', 'riz'] as const;
export type ChapterKey = (typeof CHAPTER_KEYS)[number];

/** ヘッダーメニューのリンクの並び。リンク先は SITE (config.ts) で、Header.astro が対応づける */
export const MENU_LINKS = ['instagram', 'shop'] as const;
export type MenuLink = (typeof MENU_LINKS)[number];

/** ページの全文言。en.ts を追加するときはこの型を実装する */
export interface Copy {
  meta: {
    title: string;
    description: string;
  };
  common: {
    skipToContent: string;
    navLabel: string;
    /** 外部リンクに、読み上げだけで添える注記 (「外部サイト・新しいタブで開きます」) */
    externalLinkNote: string;
  };
  header: {
    /** スマホのメニューを開く、閉じる文字 */
    menuOpen: string;
    menuClose: string;
    /** リンクの文言。並びは MENU_LINKS。フッターにも使う。外部リンクなので新しいタブで開く */
    menu: Record<MenuLink, string>;
  };
  hero: {
    title: string;
    tagline: string;
  };
  chapters: Record<ChapterKey, TitledText>;
  boutique: TitledText & {
    cta: string;
  };
  access: {
    title: string;
    nameLabel: string;
    phoneLabel: string;
    address: Fact;
    hours: Fact;
    closed: Fact;
    mapTitle: string;
  };
}
