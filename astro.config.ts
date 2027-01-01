import { defineConfig, fontProviders } from 'astro/config';
import { ja } from './src/content/ja';
import { SITE } from './src/config';

/** ページで使う全文字 (Noto Serif JP を使用文字だけにサブセットするため) */
function collectGlyphs(...sources: unknown[]): string[] {
  const chars = new Set<string>();
  const walk = (v: unknown) => {
    if (typeof v === 'string') for (const c of v) chars.add(c);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  sources.forEach(walk);
  // 印刷可能な ASCII 全部と記号は、コンポーネントに直接書かれることがあるので保険として含める
  for (let code = 0x20; code <= 0x7e; code++) chars.add(String.fromCharCode(code));
  for (const c of '©–—’“”…、。（）「」・〜') chars.add(c);
  chars.delete('\n');
  return [...chars];
}

export default defineConfig({
  // 独自ドメイン (apex)。DNS は お名前.com、ドメインは GitHub の Settings > Pages で設定 (Actions デプロイでは public/CNAME は無視される)
  site: 'https://najilaboule.com',
  base: '/',
  // v7 の既定 'jsx' はインライン要素間の空白を落とすため、旧既定に戻す
  compressHTML: true,
  fonts: [
    {
      name: 'Noto Serif JP',
      cssVariable: '--font-noto-serif-jp',
      provider: fontProviders.google(),
      weights: ['400 600'],
      styles: ['normal'],
      subsets: ['japanese'],
      fallbacks: ['serif'],
      options: {
        experimental: {
          glyphs: collectGlyphs(ja, SITE),
        },
      },
    },
  ],
});
