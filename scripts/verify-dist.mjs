// dist/index.html の不変条件を検査する。`npm run build` の最後に走る。
// 検査を足すときは checks に [名前, 真偽値] を追加する。
import { readFileSync, readdirSync, statSync } from 'node:fs';

const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const count = (re) => (html.match(re) ?? []).length;
const section = (id) => html.match(new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?<\\/section>`))?.[0] ?? '';
const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] ?? '';
const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';
const assetsDir = new URL('../dist/_astro/', import.meta.url);
const css = readdirSync(assetsDir)
  .filter((f) => f.endsWith('.css'))
  .map((f) => readFileSync(new URL(f, assetsDir), 'utf8'))
  .join('\n')
  .replace(/\s+/g, '');

const CHAPTERS = [
  ['concept', '一合、一会。', ['湯気を上げる釜', '釜の中の炊きたてのご飯と杓文字']],
  ['sake', '待つという、贅沢。', ['カウンターに置かれたグラスの酒', '酒瓶を背にグラスに注がれた酒']],
  ['obanzai', '寄り添う、駿菜。', ['木枠の箱に小鉢で並ぶおばんざい', 'ローストビーフや旬菜を小鉢で仕立てたおばんざい']],
  ['riz', 'そして、一膳。', ['お膳に揃えた炊きたてのご飯と汁、梅干し', '湯気の立つご飯に汁を注ぐ']],
];
const scripts = (html.match(/<script\b[^>]*>[\s\S]*?<\/script>/g) ?? []).filter((tag) => !/application\/ld\+json/.test(tag));
const asset = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

const checks = [
  ['html lang="ja"', /<html[^>]*\slang="ja"/.test(html)],
  ['配信 JS はヘッダーの小さなスクリプト 1 つだけ (外部ファイルなし、2KB 未満)', scripts.length === 1 && !/\ssrc=/.test(scripts[0]) && scripts[0].length < 2048],
  ['試作のページが残っていない', readdirSync(new URL('../dist/', import.meta.url)).every((name) => !name.startsWith('redesign'))],
  ['noindex が付いていない', !/noindex/.test(html)],
  ['Google Fonts への外部参照がない', !/fonts\.(googleapis|gstatic)\.com/.test(html + css)],
  ['Noto Serif JP の @font-face が自前ホストされている', /@font-face[^}]*Noto Serif JP[^}]*_astro\/fonts\//.test(html)],
  ['フォントは使う文字だけに絞ってある (300KB 未満)', (() => { const dir = new URL('../dist/_astro/fonts/', import.meta.url); const size = readdirSync(dir).reduce((sum, f) => sum + statSync(new URL(f, dir)).size, 0); return size > 0 && size < 300_000; })()],
  ['canonical', html.includes('<link rel="canonical" href="https://najilaboule.com/"')],
  ['JSON-LD Restaurant', /<script type="application\/ld\+json">\s*\{"@context":"https:\/\/schema\.org","@type":"Restaurant"/.test(html)],
  ['og:image', html.includes('content="https://najilaboule.com/images/ogp.jpg"')],
  ['skip link', /<a class="skip vh" href="#main"/.test(html) && /<main[^>]*id="main"/.test(html)],
  ['theme-color', html.includes('<meta name="theme-color" content="#15181d"')],
  ['SVG favicon の link', html.includes('<link rel="icon" type="image/svg+xml" href="/favicon.svg"')],
  ['旧 GitHub Pages の URL と base パス (/najilaboule/) が残っていない (2026-09-25 に独自ドメインへ移行)', !/atimot\.github\.io/.test(html) && !/(?:href|src|content)="\/najilaboule\//.test(html)],
  ['ヘッダーとフッターに印と店名', [header, footer].every((part) => /<a class="logo" href="#top"[^>]*>\s*<svg[^>]*>\s*<use href="#mark"><\/use>\s*<\/svg>\s*Naji la boule\s*<\/a>/.test(part)) && count(/<symbol id="mark"/g) === 1],
  ['ナビに aria-label', /<nav[^>]*aria-label="メインメニュー"/.test(header)],
  ['ヘッダー (PC の並びとスマホのメニュー) とフッターに Instagram とオンラインショップ', [[header, 2], [footer, 1]].every(([part, n]) => ['https://www.instagram.com/najilaboule/', 'https://shop.najilaboule.com/'].every((url) => part.split(`href="${url}"`).length - 1 === n))],
  ['外部リンクはすべて新しいタブで開き、読み上げの注記が付く', (() => { const links = html.match(/<a\b[^>]*href="https:[^>]*>[\s\S]*?<\/a>/g) ?? []; return links.length === 7 && links.every((a) => /target="_blank" rel="noopener noreferrer"/.test(a) && a.includes('外部サイト・新しいタブで開きます')); })()],
  ['電話予約リンク (tel:) は Access の 1 箇所だけ', count(/href="tel:03-6274-6608"/g) === 1 && section('access').includes('href="tel:03-6274-6608"')],
  ['h1 はちょうど 1 つ', count(/<h1\b/g) === 1],
  ['#top セクション', section('top') !== ''],
  ['Hero 画像は AVIF source + fetchpriority=high', /<source[^>]*type="image\/avif"/.test(section('top')) && /<img[^>]*fetchpriority="high"/.test(section('top'))],
  ['Hero 画像の preload (avif) が <picture> と同じ srcset と sizes', (() => { const tag = (html.match(/<link[^>]*rel="preload"[^>]*>/g) ?? []).find((t) => /as="image"/.test(t)); const source = section('top').match(/<source[^>]*type="image\/avif"[^>]*>/)?.[0]; const attr = (t, name) => t?.match(new RegExp(`\\s${name}="([^"]+)"`))?.[1]; return !!tag && /fetchpriority="high"/.test(tag) && !!attr(tag, 'imagesrcset') && attr(tag, 'imagesrcset') === attr(source, 'srcset') && attr(tag, 'imagesizes') === attr(source, 'sizes'); })()],
  ['章のセクション ×4 (#concept #sake #obanzai #riz) が aria-labelledby つき', CHAPTERS.every(([id]) => new RegExp(`<section[^>]*id="${id}"[^>]*aria-labelledby="${id}-title"`).test(section(id)))],
  ['章の h2 ×4', CHAPTERS.every(([id, title]) => new RegExp(`<h2[^>]*id="${id}-title"[^>]*>\\s*${title}\\s*</h2>`).test(section(id)))],
  ['章の写真は 2 枚ずつ (alt が 1 回ずつ)', CHAPTERS.every(([id, , alts]) => (section(id).match(/<img\b/g) ?? []).length === 2 && alts.every((alt) => count(new RegExp(`alt="${alt}"`, 'g')) === 1))],
  ['弐・四は写真が右 (flip)', CHAPTERS.every(([id], i) => /<section[^>]*class="[^"]*\bflip\b/.test(section(id)) === (i % 2 === 1))],
  ['#shop のボタンはオンラインショップへの外部リンク', /<a class="btn" href="https:\/\/shop\.najilaboule\.com\/"/.test(section('shop'))],
  ['#access に店名、場所、営業時間、定休日、電話', ['店名', '場所', '営業時間', '定休日', '電話'].every((label) => section('access').includes(`<dt>${label}</dt>`))],
  ['地図 iframe に title と lazy', (() => { const m = html.match(/<iframe[^>]*>/); return !!m && /title="店舗の地図[^"]*"/.test(m[0]) && /loading="lazy"/.test(m[0]); })()],
  ['地図は Google マップの掲載「Naji la boule」の埋め込み (共有→地図を埋め込む の URL。ftid と店名を照合)', (() => { const m = html.match(/<iframe[^>]*>/); return !!m && /src="https:\/\/www\.google\.com\/maps\/embed\?pb=[^"]*!1s0x60188baa66ba6b1f%3A0xc672e7499dfbb371!2sNaji%20la%20boule[^"]*!1sja!2sjp[^"]*"/.test(m[0]); })()],
  ['<footer> に著作権表記', /© \d{4} Naji la boule/.test(footer)],
  ['h2 は 6 つ (章 4 + オンラインショップ + お店の案内)', count(/<h2\b/g) === 6],
  ['以前のアイコンとロゴのファイルを残している (src/assets/icon.svg と public/favicon.svg は同一)', asset('../src/assets/icon.svg') === asset('../public/favicon.svg') && asset('../src/assets/logo.svg').includes('<svg')],
  ['文章に、文節の間の改行してよい場所 (<wbr>) が入っている', count(/<wbr>/g) > 10],
  ['CSS: 縦書き (writing-mode: vertical-rl) が使われている', css.includes('writing-mode:vertical-rl')],
];

let failed = 0;
for (const [name, ok] of checks) {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`);
  if (!ok) failed++;
}
if (failed) {
  console.error(`\nverify-dist: ${failed} 件失敗`);
  process.exit(1);
}
console.log(`\nverify-dist: ${checks.length} 件すべて通過`);
