---
version: alpha
name: Naji la boule
description: 銀座の和食店「Naji la boule」のLPの視覚言語。紙の色の地に、明朝体と写真。コーポレートサイトと同じ値と組み方を使う。
colors:
  # 値は src/styles/tokens.css と、コーポレートサイト (najilaboule-site) の tokens.css と一致させる。primary は仕様互換の別名で、値は ink と同一
  primary: "#1a1c20"
  paper: "#f6f6f3"
  stone: "#e6e6e1"
  sumi: "#15181d"
  ink: "#1a1c20"
  sub: "#575b62"
  line: "#c9cac6"
  on-sumi: "#f1f1ee"
  on-sumi-sub: "#a5a9b0"
  on-photo: "#ffffff"
typography:
  # fontSize は 901px 以上の値。900px 以下は本文の表を参照
  title:
    fontFamily: Noto Serif JP, serif
    fontSize: "52px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.24em"
  heading:
    fontFamily: Noto Serif JP, serif
    fontSize: "32px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.08em"
  body:
    fontFamily: Noto Serif JP, serif
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 2
  note:
    fontFamily: Noto Serif JP, serif
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.8
rounded:
  none: "0px"
spacing:
  section-y: "96px"
  section-y-wide: "160px"
components:
  button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "20px 48px"
  header-fixed:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  section-stone:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.ink}"
  note-text:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.sub}"
    typography: "{typography.note}"
  footer:
    backgroundColor: "{colors.sumi}"
    textColor: "{colors.on-sumi}"
  footer-note:
    backgroundColor: "{colors.sumi}"
    textColor: "{colors.on-sumi-sub}"
    typography: "{typography.note}"
---

<!--
  Google Labs の DESIGN.md オープン仕様 (https://github.com/google-labs-code/design.md) に従う。検証は `npm run lint:design`。
-->

# Design System: Naji la boule

## Overview

LPは、コーポレートサイト (`atimot/najilaboule-site`) と並べて見ても、同じ店に見えるように作る。色、書体、余白、縦書きの題名、片側に寄せた写真は、コーポレートサイトの値と組み方をそのまま使う。理由と細かな決まりは、コーポレートサイトの `docs/DESIGN.md` に書いてある。ここには、LPだけの決まりを書く。

2027年1月までの焦茶と金のデザインは [docs/archive/design-dark.md](./docs/archive/design-dark.md) に残してある。姉妹の Shopify ショップは、その文書をもとに作られている。

## Colors

地は、最初から最後まで紙の色 (`paper`) にする。暗い写真が、紙に開いた夜の窓に見えるようにするため。フッターだけ墨色 (`sumi`)。差し色は使わない。

## Typography

書体は Noto Serif JP だけ。フォントは、ページで使う文字だけに絞って自前で配信する (`astro.config.ts`)。文言は `src/content/ja.ts` に書く。部品に直接書いた文字は、フォントに入らない。章の題名と冒頭の言葉は縦書きで、1列に収めて折り返さない。文章は、組み立てのときに「。」ごとの改行と、文節の間の改行してよい場所を入れる (`src/lib/phrases.ts`)。

| 役割 | 901px 以上 | 900px 以下 |
| --- | --- | --- |
| 縦書きの題名 | 52px | 40px |
| 見出し | 32px | 26px |
| 本文 | 16px | 16px |

## Layout

- **冒頭 (`Hero.astro`)**：左に空の膳の写真、右端に縦書きの題名。写真に文字は重ねない。
- **章 (`Chapter.astro`)**：1章に写真は1枚。大きさと置き方は、写真の役割に合わせて章ごとに変える。題名は左右どちらかの端に寄せる。「そして、一膳。」は、冒頭の写真と同じ大きさで左右を反転し、対だと分かるようにする。
- **スマホ (900px 以下)**：冒頭は、題名のあとに写真を全幅で置く。章は、写真の下に、左に文章、右に縦書きの題名を置く。
- **オンラインショップとお店の案内**：左に見出し、右に内容を 3:9 で置く。

## Components

### 写真

考え方は「空の茶碗が、満ちるまで。」。米を待つ時間まで献立になっていることを、写真の順番で伝える。

| | 場面 | 写すもの | 比率 |
| --- | --- | --- | --- |
| 1 | 冒頭 | 空の膳。奥のぼけた暗がりに釜 | 4:5 |
| 2 | 一合、一会。 | 蓋が上がる瞬間の湯気。米は縁だけ見せる | 3:2 |
| 3 | 待つという、贅沢。 | 店の中の引き。ページで最大 | 16:9、スマホ 4:5 |
| 4 | 寄り添う、駿菜。 | 一つの小鉢への寄り。小さく置く | 1:1 |
| 5 | そして、一膳。 | 1 と同じ席、同じ構図で、満ちた膳 | 4:5 |
| 6 | この一粒を、ご自宅へ。 | 昼の光の、炊く前の米。縁を紙の色に溶かす | 3:2 |
| 7 | お店の案内 | 夜の入口 | 4:5 |

- 1 と 5 の対を崩さない。炊けた米をはっきり見せるのは 5 だけにする。
- 紙の明るさに合わせて、夜の写真を明るく補正しない。
- 店にない物で和風を足さない。店内と入口は、必ず実際の写真を使う。
- 【見本】1 と 6 は枠だけ、2〜5 は以前の写真を仮に置いている。7 は、写真が届いてから場所を作る。公開前に、すべて実写にする。
- 以前の写真は橙が強いので、彩度を CSS で 0.74 に落としている (`base.css`)。新しい写真が揃ったら外す。

### ロゴとアイコン

ヘッダーとフッターには、コーポレートサイトと同じ印と店名を置く (`Logo.astro`)。

以前の9色のドットのアイコンは、また使うかもしれないので残してある。

- ブラウザのタブやホーム画面のアイコン (`public/favicon*`、`apple-touch-icon.png`、`android-chrome-*.png`) は、以前のものを今も使っている。
- ページの中のアイコンとロゴ (`src/assets/icon.svg`、`src/assets/logo.svg`、`BrandLockup.astro`) は、置いてあるだけで使っていない。戻すときは、`Logo.astro` のリンクの中身を `<BrandLockup />` に替え、`--lockup-height` で高さを決める。

### ヘッダー

PCの冒頭では、ロゴは写真の上、リンクは紙の上に置く。冒頭を過ぎたら紙の色の細い帯にして上に固定する。900px 以下では「メニュー」で開く。帯の切り替えと、メニューを開いている間に裏の本文へ移れないようにする処理だけ、小さな JavaScript を使う。JavaScript が動かなくても、リンクとメニューは使える。

## Do's and Don'ts

- 色、文字、余白の値は `src/styles/tokens.css` を使う。コーポレートサイトの値を変えたら、ここも揃える。
- 写真を足したくなったら、増やさずに余白を広げる。
- 文字を写真に重ねない（PCの冒頭のロゴを除く）。
- `prefers-reduced-motion` では、動きを止める。
