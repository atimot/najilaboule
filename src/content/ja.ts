import type { Copy } from '../i18n/types';

export const ja: Copy = {
  meta: {
    title: 'Naji la boule | Ginza',
    description:
      '銀座の夜、米と汁を嗜む。ご注文のあとに一釜ずつ炊き上げるお米と、おばんざい、汁、そして少しの酒。銀座6丁目の和食店「Naji la boule (ナジラブール)」公式サイト。ご予約は03-6274-6608まで。',
  },
  common: {
    skipToContent: '本文へスキップ',
    navLabel: 'メインメニュー',
    externalLinkNote: '外部サイト・新しいタブで開きます',
  },
  header: {
    menuOpen: 'メニュー',
    menuClose: '閉じる',
    menu: { instagram: 'Instagram', shop: 'オンラインショップ' },
  },
  hero: {
    // 縦書き。\n で右列「銀座の夜、」左列「米と汁を嗜む。」の 2 列になる
    title: '銀座の夜、\n米と汁を嗜む。',
    tagline: 'Riz et Soupe, et un peu d’alcool.',
  },
  // 献立の 4 章。題名は縦書きの 1 列で、折り返さない
  chapters: {
    concept: {
      title: '一合、一会。',
      body: 'ご注文のあとに火を入れ、一釜ずつ炊き上げます。\n蓋を開けた瞬間の湯気と、粒の艶。\n炊きたてのお米を、そのままお楽しみください。',
    },
    sake: {
      title: '待つという、贅沢。',
      body: '釜が湯気を上げるまでの、ひととき。\nただの待ち時間ではなく、銀座の夜の余白です。\n盃を傾けながら、ゆっくりとお過ごしください。',
    },
    obanzai: {
      // 「駿菜」は造語 (あえて「旬菜」ではない)。本文の「旬菜」は普通の語
      title: '寄り添う、駿菜。',
      body: '盃の肴に、炊きたての米の相手に。\n旬菜を、小鉢にひとつずつ仕立てました。\nお好みのものを、お選びください。',
    },
    riz: {
      title: 'そして、一膳。',
      body: '釜で炊きあがったお米を、心ゆくまで。\n旬菜と、備え付けの汁を添えて。\n銀座の夜の締めくくりに、静かな一膳を。',
    },
  },
  boutique: {
    title: 'この一粒を、\nご自宅へ。',
    body: '当店のお米は、オンラインショップでもお求めいただけます。\n店で出会った味を、ご家庭の食卓でも。',
    cta: 'オンラインショップを開く',
  },
  access: {
    title: 'お店の案内',
    address: { label: '場所', value: '東京都中央区銀座6-12-12\n銀座ステラビル2階' },
    hours: { label: '営業時間', value: '20:00〜23:30' },
    closed: { label: '定休日', value: '土日祝日' },
    nameLabel: '店名',
    phoneLabel: '電話',
    mapTitle: '店舗の地図 — 東京都中央区銀座6-12-12 銀座ステラビル2階',
  },
};
