import { loadDefaultJapaneseParser } from 'budoux';
import { parse, type HTMLElement, type Node, type TextNode } from 'node-html-parser';

const parser = loadDefaultJapaneseParser();

/** 文章が入る要素。横に並べる部品（flex）の中の文字は、<wbr> で分かれてしまうので入れない。 */
const BLOCKS = 'p, h1, h2, h3, li, dt, dd, th, td, figcaption, blockquote, .btn, footer nav a, .rows b, .rows span, .news-list b, .idx b, .idx span, .latest .t';
/** 1行で出すと決めているところ */
const KEEP = '.v, .nb, .vh, .compare, .meta, time, svg, script, style';
/** 行の頭に来ると読みにくい短い語。前の文節につなげる。 */
const JOIN = /^(?:方(?!法|針|向)|こと|ため|とき|ついて|よって|ください|ひとつ|もらう|かりに|い[るた]|あ[るりっ]|し[てたま]|[ぁ-ん][、。]?$)/;
const JOIN_MAX = 6;
/** 番地まで続く住所は、都道府県のあとでも改行してよい。市区町村は「十日町市」のように名前と見分けられないので、区切りにしない。 */
const ADDRESS = /^(東京都|北海道|(?:大阪|京都)府|.{2,3}県)(.*\d.*\n?)$/;
/** スマホの狭い列に収まらない長い文節は、カタカナの語と助詞のあとでも改行してよい。 */
const LONG = 10;
const KATAKANA = /(?<=[ァ-ヶー]{2}[でにをがはと])(?=.{4})/;
/** 記号のあとでも改行しないところ。番地と電話番号、「2、3回」、短いかぎかっこと助詞（「新之助」と） */
const TOGETHER = /\d+(?:-\d+)+|\d+、\d+(?![\d:：])[^<、。\s]{0,4}|「[^」<]{1,10}」[とをのがはにへでも]/g;

/** 文を文節に分ける。 */
export function phrases(text: string): string[] {
  const out: string[] = [];
  let open = false;
  for (const part of parser.parse(text)) {
    const last = out.at(-1);
    const short = part.length <= JOIN_MAX && JOIN.test(part);
    // 【 】の中と、「2、3回」「1合は180ml」のような数の続きは分けない。
    const numbers = last !== undefined && /^\d/.test(last) && /^\d/.test(part);
    if (last !== undefined && (open || short || numbers)) out[out.length - 1] = last + part;
    else out.push(part);
    open = out.at(-1)!.lastIndexOf('【') > out.at(-1)!.lastIndexOf('】');
  }
  return out
    // 住所の前後には、郵便番号や建物の名前との間に、もともとの改行（\n）がある。
    .flatMap((part) => part.split(/(?<=\n)/))
    .flatMap((part) => ADDRESS.exec(part)?.slice(1) ?? (part.length > LONG ? part.split(KATAKANA) : part));
}

/**
 * ページの文章を「。」ごとに改行し（<br>）、文の途中には、改行してよい場所（<wbr>）を文節ごとに入れる。
 * 文節で改行する CSS（word-break: auto-phrase）は、Safari と Firefox では効かないため、組み立てのときに入れておく。
 * ほかの場所で改行しないようにするのは、base.css の word-break: keep-all。
 */
export function breakByPhrase(html: string): string {
  const root = parse(html, { comment: true });
  for (const block of root.querySelectorAll(BLOCKS)) {
    if (block.closest(KEEP)) continue;
    let run: TextNode[] = [];
    const flush = () => {
      mark(run);
      run = [];
    };
    const walk = (node: Node) => {
      if (node.nodeType === 3) run.push(node as TextNode);
      if (node.nodeType !== 1) return;
      const el = node as HTMLElement;
      if (el !== block && (el.matches(BLOCKS) || el.matches(KEEP) || el.rawTagName === 'br')) return flush();
      el.childNodes.forEach(walk);
    };
    walk(block);
    flush();
  }
  return root.toString();
}

/** 「。」のあとの場所。文の終わりだけを数え、かっこの中、文章の最後、もともと改行があるところは除く。 */
function sentenceEnds(text: string): Set<number> {
  const ends = new Set<number>();
  let depth = 0;
  for (let i = 0; i < text.length; i++) {
    if ('「『（【'.includes(text[i]!)) depth++;
    else if ('」』）】'.includes(text[i]!)) depth = Math.max(0, depth - 1);
    else if (text[i] === '。' && depth === 0 && /^[^\S\n]*[^\s]/.test(text.slice(i + 1))) ends.add(i + 1);
  }
  return ends;
}

/** リンクなどで分かれた文字を、1つの文章としてまとめて分け、元の場所に、文の終わりは <br>、文節の間は <wbr> を入れる。 */
function mark(nodes: TextNode[]) {
  const all = nodes.map((node) => node.rawText).join('');
  const sentences = sentenceEnds(all);
  const cuts = new Set(sentences);
  let end = 0;
  for (const part of phrases(all).slice(0, -1)) cuts.add((end += part.length));
  const sorted = [...cuts].sort((a, b) => a - b);
  let from = 0;
  for (const node of nodes) {
    const text = node.rawText;
    const to = from + text.length;
    let html = '';
    let at = from;
    for (const cut of sorted.filter((cut) => cut > from && cut <= to)) {
      html += text.slice(at - from, cut - from) + (sentences.has(cut) ? '<br>' : '<wbr>');
      at = cut;
    }
    node.rawText = (html + text.slice(at - from)).replace(TOGETHER, '<span class="nb">$&</span>');
    from = to;
  }
}
