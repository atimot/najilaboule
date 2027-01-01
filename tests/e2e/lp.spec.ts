import { test, expect } from './fixtures';

test.beforeEach(async ({ page }) => {
  await page.goto('./');
});

/** フォントにない文字が混ざると、その字だけ別の書体になる (astro.config.ts の collectGlyphs で集める) */
test('ページの文字がすべてフォントに入っている', async ({ page }) => {
  const missing = await page.evaluate(async () => {
    await document.fonts.ready;
    const family = getComputedStyle(document.body).fontFamily.split(',')[0];
    const draw = (char: string, font: string) => {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 48;
      const context = canvas.getContext('2d')!;
      context.font = `32px ${font}`;
      context.fillText(char, 4, 38);
      return canvas.toDataURL();
    };
    const chars = [...new Set(document.body.innerText)].filter((char) => char.trim());
    // 代わりの書体を変えても同じ形なら、このフォントで描けている
    return chars.filter((char) => draw(char, `${family}, serif`) !== draw(char, `${family}, monospace`));
  });
  expect(missing).toEqual([]);
});

test('ページが読み込める (h1、フォント、Hero の写真)', async ({ page }) => {
  await expect(page.locator('h1')).toHaveCount(1);

  const fontLoaded = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].some((face) => face.family.includes('Noto Serif JP') && face.status === 'loaded');
  });
  expect(fontLoaded, 'Noto Serif JP が読み込まれていない').toBe(true);

  const hero = page.locator('#top img[fetchpriority="high"]');
  await expect(hero).toBeVisible();
  await expect.poll(() => hero.evaluate((img: HTMLImageElement) => img.naturalWidth), 'Hero の写真が描かれていない').toBeGreaterThan(0);
});

test('ヘッダーのリンクが使える (PC は並び、スマホはメニュー)', async ({ page }) => {
  const header = page.getByRole('banner');
  if (page.viewportSize()!.width > 900) {
    const nav = header.getByRole('navigation', { name: 'メインメニュー' });
    await expect(nav.getByRole('link')).toHaveCount(2);
    for (const link of await nav.getByRole('link').all()) await expect(link).toBeVisible();
    return;
  }

  const menu = header.locator('.menu');
  const toggle = menu.locator('summary');
  const links = menu.getByRole('link');
  await toggle.click();
  await expect(links).toHaveCount(2);
  for (const link of await links.all()) await expect(link).toBeVisible();
  // 開いている間は、裏の本文へ移れない
  await expect(page.locator('main')).toHaveJSProperty('inert', true);

  await toggle.click();
  await expect(links).toHaveCount(0);
  await expect(page.locator('main')).toHaveJSProperty('inert', false);

  await toggle.click();
  await page.keyboard.press('Escape');
  await expect(menu).not.toHaveAttribute('open');
  await expect(page.locator('main')).toHaveJSProperty('inert', false);

  // 少しスクロールしたところで開いても、画面全体を覆う
  await page.evaluate(() => window.scrollTo({ top: 50, behavior: 'instant' }));
  await toggle.click();
  const panel = (await menu.getByRole('navigation').boundingBox())!;
  expect(panel.y, 'メニューが画面の上からずれている').toBeCloseTo(0, 0);
  expect(panel.height).toBeGreaterThanOrEqual(await page.evaluate(() => window.innerHeight) - 1);

  // ロゴを押しても閉じる
  await header.getByRole('link', { name: 'Naji la boule' }).click();
  await expect(menu).not.toHaveAttribute('open');
  await expect(page.locator('main')).toHaveJSProperty('inert', false);
});

test('冒頭の写真を過ぎると、ヘッダーが上に固定される', async ({ page }) => {
  const header = page.getByRole('banner');
  await expect(header).not.toHaveClass(/fix/);
  await page.locator('#sake').scrollIntoViewIfNeeded();
  await expect(header).toHaveClass(/fix/);
  await expect(header).toBeInViewport();
});

test('横にはみ出さない', async ({ page }) => {
  for (const width of [320, 390, 768, 901, 1100, 1440, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth), `${width}px で横にはみ出している`).toBeLessThanOrEqual(width);
  }
});

/** 章の並び (src/i18n の CHAPTER_KEYS と同じ id) */
const CHAPTERS = ['concept', 'sake', 'obanzai', 'riz'] as const;

test('4 章の見出しと写真が描かれる', async ({ page }) => {
  for (const id of CHAPTERS) {
    const section = page.locator(`#${id}`);
    await section.scrollIntoViewIfNeeded();
    await expect(section.getByRole('heading', { level: 2 }), `${id} の見出しが見えない`).toBeVisible();

    // 写真は loading="lazy"。スクロールで表示してから描画を待つ
    await expect(section.locator('img')).toHaveCount(1);
    for (const photo of await section.locator('img').all()) {
      await photo.scrollIntoViewIfNeeded();
      await expect
        .poll(() => photo.evaluate((img: HTMLImageElement) => (img.complete ? img.naturalWidth : 0)), `${id} の写真が描かれていない`)
        .toBeGreaterThan(0);
    }
  }
});

test('オンラインショップのボタンと電話のリンクが見える', async ({ page }) => {
  const cta = page.locator('#shop').getByRole('link', { name: /オンラインショップを開く/ });
  await cta.scrollIntoViewIfNeeded();
  await expect(cta, 'オンラインショップのボタンが見えない').toBeVisible();

  // 電話番号は変わることがあるので値は見ない (Access に tel: リンクが 1 本あって見えること)
  const tel = page.locator('#access a[href^="tel:"]');
  await expect(tel, 'Access の tel: リンクは 1 本のはず').toHaveCount(1);
  await tel.scrollIntoViewIfNeeded();
  await expect(tel, 'Access の電話のリンクが見えない').toBeVisible();
});
