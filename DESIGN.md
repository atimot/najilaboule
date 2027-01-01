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

地は紙の色 (`paper`)。「寄り添う、駿菜。」とオンラインショップの区画だけ、石の色 (`stone`) にする。冒頭の写真の下地とフッターは墨色 (`sumi`)。差し色は使わない。

## Typography

書体は Noto Serif JP だけ。フォントは、ページで使う文字だけに絞って自前で配信する (`astro.config.ts`)。文言は `src/content/ja.ts` に書く。部品に直接書いた文字は、フォントに入らない。章の題名と冒頭の言葉は縦書きで、1列に収めて折り返さない。文章は、組み立てのときに「。」ごとの改行と、文節の間の改行してよい場所を入れる (`src/lib/phrases.ts`)。

| 役割 | 901px 以上 | 900px 以下 |
| --- | --- | --- |
| 縦書きの題名 | 52px | 40px |
| 見出し | 32px | 26px |
| 本文 | 16px | 16px |

## Layout

- **章 (`Chapter.astro`)**：4つとも同じ組み方にする。PCでは、大きな写真 (4:5) を片側に、縦書きの題名を反対側の端に置き、その間に小さな写真 (3:2) と文章を置く。壱・参は写真が左、弐・四は右。題名は左右の端に交互に寄せ、中途半端な位置に置かない。
- **スマホ (900px 以下)**：全幅の大きな写真の下に、左に文章と小さな写真、右に縦書きの題名を置く。
- **オンラインショップとお店の案内**：左に見出し、右に内容を 3:9 で置く。

## Components

### 写真

今の写真は橙が強いので、彩度を CSS で 0.74 に落とし、コーポレートサイトの写真に近づけている。酒の2枚だけは 0.5 にする。写真を替えたら、この補正と、切り取る位置 (`Hero.astro` と `Chapter.astro`) を見直す。

### ロゴとアイコン

ヘッダーとフッターには、コーポレートサイトと同じ印と店名を置く (`Logo.astro`)。

以前の9色のドットのアイコンは、また使うかもしれないので残してある。

- ブラウザのタブやホーム画面のアイコン (`public/favicon*`、`apple-touch-icon.png`、`android-chrome-*.png`) は、以前のものを今も使っている。
- ページの中のアイコンとロゴ (`src/assets/icon.svg`、`src/assets/logo.svg`、`BrandLockup.astro`) は、置いてあるだけで使っていない。戻すときは、`Logo.astro` のリンクの中身を `<BrandLockup />` に替え、`--lockup-height` で高さを決める。

### ヘッダー

冒頭では写真の上に重ね、写真を過ぎたら紙の色の細い帯にして上に固定する。900px 以下では「メニュー」で開く。帯の切り替えと、メニューを開いている間に裏の本文へ移れないようにする処理だけ、小さな JavaScript を使う。JavaScript が動かなくても、リンクとメニューは使える。

## Do's and Don'ts

- 色、文字、余白の値は `src/styles/tokens.css` を使う。コーポレートサイトの値を変えたら、ここも揃える。
- 章を1つだけ違う組み方にしない。
- 文字を写真に重ねるのは冒頭だけにする。
- `prefers-reduced-motion` では、動きを止める。
