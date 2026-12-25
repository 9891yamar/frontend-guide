# Frontend Lab — CLAUDE.md

## プロジェクト概要

モダンなCSS・HTML・Web APIをサンプル付きでわかりやすく解説するサイト。
Astro + MDX 製。スタイルはマテリアルデザイン準拠のプレーン CSS。

---

## トピック追加の判断基準・頻度

### いつ追加するか（イベント駆動）

定期追加ではなく、以下のイベントを起点に判断する：

1. **Baseline「Newly Available」になったとき** — Chrome・Safari・Firefox の3ブラウザが揃ったタイミング。[web.dev/baseline](https://web.dev/baseline) で確認できる。最優先トリガー。
2. **メジャーブラウザのリリース時** — Chrome/Firefox は約4週ごと、Safari は年2回。リリースノートを見て「取り上げる価値があるか」を判断する。
3. **State of CSS / State of JS の結果公開時（年1回）** — 「認知度は高いが理解度が低い」機能がトピック候補として浮かび上がる。

現実的な頻度感：**月1〜2本**。週1本は品質（Figure・Demo・わかりやすい説明）を保つには多すぎる。

### 追加する・しないの判断基準

| 優先度 | 条件 | 対応 |
|--------|------|------|
| **高** | 3ブラウザ対応済み・実務でよく使う | すぐ追加 |
| **中** | Chrome/Firefox 対応済み・Safari は近い | 追加してブラウザ対応を PointBox に明記 |
| **低** | Chrome のみ・実験的 | 見送り or PointBox に「先行実装」と明記 |

**追加しない基準：**
- 既存トピックの節（セクション）として書けるほど小さい
- ブラウザ実装がまだ不安定・仕様変更が頻繁
- 実務での使用頻度が極めて低い

### このサイトに足りないトピックの探し方

「新しいトピックを追加して」と言われたとき、まず以下を確認する：

1. [web.dev/baseline](https://web.dev/baseline) で直近の Newly Available を確認
2. 既存トピック一覧（`src/content/` 以下）と照合して未収録のものを洗い出す
3. 上記の優先度基準で判断してから作成する

---

## 「〇〇の解説ページを作って」「新しいトピックを追加して」と言われたとき

ユーザーからトピック名・技術名・仕様名を渡されたら、**確認なしに自分で調べ・解釈し**、MDX ファイルを 1 本作成する。追加で質問せず、以下の手順をそのまま実行する。

### 0. まず自分で調べる（必須）

ページを作る前に、以下の順番で技術の最新情報を収集する：

1. **WebSearch** で `"技術名" site:developer.mozilla.org` を検索し、仕様・構文・プロパティ値を確認する
2. **WebSearch** で `"技術名" site:web.dev OR site:developer.chrome.com` を検索し、実用例・「なぜ使うか」の解説を得る（Adam Argyle・Una Kravets など CSS 第一人者の記事が多く、デモ付きで参考になる）
3. **WebFetch** で MDN の該当ページを取得し、Syntax・Parameters・Browser compatibility を確認する
4. **WebFetch** で `https://caniuse.com/?search=技術名` を取得し、正確なブラウザ対応バージョンを確認する（PointBox の「Chrome XX+、Safari XX+、Firefox XX+」に使う）
5. 得た情報をもとに、**デモコード・説明文・PointBox の内容をすべて自分で考えて書く**

調べた内容は正確に反映させる。「たぶんこうだろう」ではなく MDN・web.dev・caniuse ベースで書く。

**各ソースの使い分け：**

| ソース | 使う場面 |
|--------|---------|
| MDN | 仕様・構文・プロパティ値の一覧 |
| web.dev / Chrome Developers | 「なぜ便利か」の説明・実用デモの参考 |
| caniuse.com | ブラウザ対応バージョンの確定 |

### 1. カテゴリを判断してファイルを置く

| カテゴリ | 起点 | タイトルの形 | 置き場所 |
|---------|------|------------|----------|
| **CSS** | 「この仕様・機能を理解したい」 | プロパティ名・セレクター名・アットルール名 | `src/content/css/` |
| **HTML** | 「この仕様・機能を理解したい」 | 要素名・属性名 | `src/content/html/` |
| **JS** | 「この仕様・機能を理解したい」 | API名・インターフェース名 | `src/content/js/` |
| **テクニック** | 「これを作りたい・実現したい」 | 視覚的な結果・UIパターンの名前 | `src/content/technique/` |

#### テクニックに分類する基準

**テクニック** に分類する条件（どちらかを満たせばテクニック）：

1. **複数の技術の組み合わせ**で実現する — 単一の仕様・APIでは説明が完結しない
2. **タイトルがゴール（やりたいこと）で表現される** — 「〜アニメーション」「〜エフェクト」「〜UI」「〜レイアウトパターン」

**迷ったときの判断フロー：**

```
そのタイトルをそのまま MDN で検索したらページが出る？
  YES → CSS / HTML / JS
  NO  → テクニック
```

**判断例：**

| トピック | カテゴリ | 理由 |
|---------|---------|------|
| `:has()` | CSS | MDN に単独ページがある仕様 |
| Intersection Observer | JS | MDN に単独ページがある API |
| タイピングアニメーション | テクニック | `steps()` + `overflow` + `border` の組み合わせパターン |
| ガラスモーフィズム | テクニック | `backdrop-filter` + `background` + `border` の組み合わせ |
| ダークモード切り替え | テクニック | `prefers-color-scheme` + CSS カスタムプロパティの実装パターン |
| アコーディオン UI | テクニック | `<details>` or JS + CSS アニメーションの実装パターン |
| `scroll-behavior` | CSS | 単一プロパティ |
| スムーススクロール実装 | テクニック | JS + CSS の組み合わせ、ユーザーの「作りたいもの」が起点 |

ファイル名はケバブケース。例: `anchor-positioning.mdx`、`popover.mdx`、`glass-morphism.mdx`

### 2. frontmatter を書く

**css / html / js カテゴリの場合:**

```yaml
---
title: "技術の正式名称（読みやすく）"
description: "その技術が何を解決するか・何が嬉しいかを 1〜2 文で。専門用語を使う場合は括弧で補足。"
category: "css"          # css / html / js のいずれか
tags: ["タグ1", "タグ2"] # 3つ程度。英語の仕様名＋日本語の用途
publishedAt: "YYYY-MM-DD"  # ← 「ページ追加日」ではなく「情報の鮮度日付」を入れる（下記参照）
reference: "https://..."       # 参考URL（任意）
referenceLabel: "記事タイトル" # 任意
---
```

**technique カテゴリの場合（`category` フィールドは不要）:**

```yaml
---
title: "テクニックの名前"
description: "何を実現するか・どんな見た目・動きになるかを 1〜2 文で。"
tags: ["CSS", "animation"] # 使う技術名をタグに入れる
publishedAt: "YYYY-MM-DD"  # ← 「ページ追加日」ではなく「情報の鮮度日付」を入れる（下記参照）
---
```

**description の書き方のコツ:** 「〜ができる機能」ではなく「〜が不要になる」「〜をCSSだけで実現できる」のように、**以前との違い・メリット**を先に書く。

#### `publishedAt` の決め方（重要）

`publishedAt` はページを作った日**ではなく**、その技術が実際に使えるようになった時期を入れる。これによりトピック一覧の「新しい順」が情報の鮮度順になる。

**基準:** Chrome・Safari・Firefox の**主要3ブラウザすべてで安定実装された月**（最後のメジャーブラウザが対応した月）

```
手順:
1. caniuse.com で各ブラウザの対応バージョンを確認する
2. 最も遅かったブラウザの対応月を使う
3. YYYY-MM-01 形式で書く（日は 01 固定）
```

**例外：**
- Safari または Firefox がまだ未対応の場合 → Chrome の実装月を使い、PointBox に限定的なブラウザ対応状況を明記する（`field-sizing`、`anchor-positioning`、`scroll-driven-animations` など）
- テクニックページ → 構成要素となる技術のうち最も新しいものが揃った月を使う

**参考値（代表的なトピック）:**

| 時期 | 技術 |
|------|------|
| 2024 | `@starting-style`（2024-08）、`@property`（2024-07）、`content-visibility`（2024-09）、Popover API（2024-04）|
| 2023 | Container Queries（2023-02）、CSS Nesting（2023-12）、Subgrid（2023-08）|
| 2022 | `@layer`（2022-03）、`<dialog>`（2022-03）、`overscroll-behavior`（2022-09）|
| 2020〜 | `clamp()`（2020-04）、Logical Properties（2021-09）、Clipboard API（2021-03）|
| 〜2019 | Scroll Snap（2019-07）、Intersection Observer（2019-03）、`position: sticky`（2019-09）|

### 3. import 文（ファイル先頭、frontmatter の直後）

```mdx
import Demo from '../../components/Demo.astro';
import PointBox from '../../components/PointBox.astro';
import RelatedTopics from '../../components/RelatedTopics.astro';
```

`RelatedTopics` は関連トピックがない場合でも import しておいてよい（使わなければ出力に影響しない）。

### 4. MDX ファイルを作成したら必ずやること

1. `pnpm run build` を実行してビルドエラーがないか確認する
2. エラーがあれば修正してから完了を報告する
3. 既存トピックとの関連マップを確認し、双方向リンクが必要なら既存 MDX も更新する

---

---

## テクニックページの作り方

「〇〇のテクニックを実装して」と言われたとき。ユーザーが説明したゴールを自分で解釈し実装する。

### テクニックページの構成（この順番で書く）

1. **完成デモ（最初に置く）** — 説明より先に動くものを見せる
2. **仕組みの説明** — 核心となる部分から順に分解して説明
3. **完全なコード** — コピペで使えるまとまったコードブロック
4. **応用・バリエーション**（あれば）

### テクニックページのデモの書き方

- デモは**ページ冒頭**に置く（css/html/js ページとは逆順）
- 「もう一度再生」ボタンなど、**繰り返し試せる**インタラクションを入れる
- 仕組みの説明では、全体コードを一気に見せるのではなく**パーツごとに分解**して示す

### カテゴリの表示ルール

カテゴリ（CSS / HTML / JS / テクニック）は4色の色分け・色ドット・カード上端の色線を行わず、本文と同じ墨雪（`#243D4D`）のテキストラベルで統一する。配色・デザインルールの正本はリポジトリルートの `DESIGN.md` を参照する。

---

## css / html / js ページの構成（この順番で書く）

### ① 〇〇とは（冒頭の説明）

- **最初の段落は 3〜4 文以内**。「何ができるか」「今まで何が不便だったか」「それがどう解決されるか」の順に書く。
- 核心となる構文・プロパティ名を `code` で示す。
- 「〜だったのが〜になった」という Before/After の視点を意識する。

### ② 基本の書き方 / 使い方

- 最小限の動くコードを ` ```css ``` ` や ` ```javascript ``` ` で示す。
- 1 ブロックで全部詰め込まず、段階的に示す（基本 → オプション → 応用）。
- プロパティの値やオプションは **表**で整理する。

### ③ ライブデモ（必須・最重要）

`<Demo>` コンポーネントを使い、ページ内で実際に動くサンプルを埋め込む。

```mdx
<Demo label="デモのタイトル">
  <style>{`
    /* デモ専用のスタイル。クラス名は他と衝突しないようプレフィックスをつける */
    /* 例: .cq-card、.has-form、.sda-progress など */
  `}</style>
  <!-- HTML -->
  <script>{`
    /* 必要な場合のみ。インラインで完結させる */
  `}</script>
</Demo>
```

**デモを作るときの鉄則:**
- **触れるもの**にする。ドラッグ・クリック・入力など操作できる要素を入れる。
- デモ内のクラス名は必ずプレフィックスを付けてグローバルと衝突させない。
- 「何を確認するデモか」がひと目でわかるラベルにする。
- 複数のユースケースがある場合は `<Demo>` を複数並べる。

### ④ PointBox（補足・注意・Tips）

3 種類を使い分ける。セクションの区切りに自然に挿入する。

```mdx
<PointBox type="tip" title="ショートハンドの書き方">
補足情報。知っておくと便利なこと。
</PointBox>

<PointBox type="info" title="ブラウザ対応">
Chrome XX+、Safari XX+、Firefox XX+ で対応済みです。
</PointBox>

<PointBox type="warn" title="注意点のタイトル">
ハマりやすい落とし穴や制約。
</PointBox>
```

### ⑤ 他の技術との使い分け（あれば）

- 「既存の方法 vs この技術」で**どちらを使うべきか**の基準を示す。
- 箇条書きで端的に。

### ⑥ ブラウザ対応（末尾に必ず入れる）

`<PointBox type="info">` で。主要ブラウザ 3 つのバージョンを明記する。

### ⑦ 関連トピック（関連があれば末尾に追加）

`<RelatedTopics>` コンポーネントを使う。**関連がなければ書かない**。

```mdx
import RelatedTopics from '../../components/RelatedTopics.astro';

<RelatedTopics topics={[
  { title: "Scroll-driven Animations", href: "/css/scroll-driven-animations", category: "css" },
  { title: "<dialog> 要素", href: "/html/dialog", category: "html" },
]} />
```

**関連ありと判断する基準（どれか1つに当てはまれば追加）:**
- 同じ仕様の親子・拡張関係（例: Grid → Subgrid）
- 同じ目的を異なる手段で達成する（例: Scroll-driven Animations ↔ Intersection Observer）
- 一方のデモや用途で他方がよく使われる（例: `:has()` ↔ `<dialog>` のフォーム状態）

**既存トピックとの関連マップ（新しいトピックを追加するときに参照）:**

| トピック | 関連トピック |
|---------|-------------|
| CSS Grid Layout (`/css/grid-layout`) | CSS Subgrid |
| CSS Subgrid (`/css/subgrid`) | CSS Grid Layout |
| Scroll-driven Animations (`/css/scroll-driven-animations`) | Intersection Observer API |
| Intersection Observer API (`/js/intersection-observer`) | Scroll-driven Animations |
| `:has()` セレクター (`/css/has-selector`) | `<dialog>` 要素 |
| `<dialog>` 要素 (`/html/dialog`) | Invoker Commands API、Popover API、:has() セレクター |
| Popover API (`/html/popover`) | Invoker Commands API、`<dialog>` 要素 |
| Invoker Commands API (`/html/invoker-commands`) | `<dialog>` 要素、Popover API |
| CSS `shape()` 関数 (`/css/shape-function`) | `@property`、`clamp()` |
| CSS コンテナクエリ (`/css/container-queries`) | なし |

新しいトピックを追加した際は、**既存トピックの関連マップも更新**すること（双方向でリンクが必要な場合は既存の MDX ファイルにも追記する）。

---

## 文体・トーン

- **読者は「その技術を初めて聞いた中級フロントエンドエンジニア」**を想定する。
- 「〜です」「〜ます」調で統一。
- 専門用語（英語）はそのまま使い、初出時だけ日本語で補足。
- 「とても」「非常に」などの形容は使わない。事実と効果だけで語る。
- 長い説明より短いコードブロックを優先する。

---

## コンポーネント仕様

### `<Demo label="...">` — [src/components/Demo.astro](src/components/Demo.astro)

ライブプレビュー枠を描画する。`<style>` `<script>` をそのまま子要素に書ける。

### `<Figure caption="...">` — [src/components/Figure.astro](src/components/Figure.astro)

キャプション付きの図版枠。概念図・ダイアグラム・比較図などを入れる。インタラクションが不要な「見るだけ」の図に使う。

```mdx
<Figure caption="図1 — メディアクエリとコンテナクエリの違い">
  <style>{` /* 図専用スタイル */ `}</style>
  <!-- 図のHTML -->
</Figure>
```

### `<Compare leftLabel="..." rightLabel="..." leftBad? caption?>` — [src/components/Compare.astro](src/components/Compare.astro)

2カラムの Before/After または A/B 比較レイアウト。`leftBad={true}` を付けると左側が赤ラベルになる。コードブロックや図を `slot="left"` / `slot="right"` で渡す。

```mdx
<Compare leftLabel="JavaScript が必要だった" rightLabel=":has() で CSS だけ" leftBad={true} caption="実現手段の比較">
  <div slot="left">

  ```javascript
  // 旧来の方法
  input.addEventListener('change', () => {
    label.classList.toggle('active', input.checked);
  });
  ```

  </div>
  <div slot="right">

  ```css
  /* :has() を使うと */
  label:has(input:checked) {
    background: #d3e3fd;
  }
  ```

  </div>
</Compare>
```

### `<PointBox type="info|tip|warn" title="...">` — [src/components/PointBox.astro](src/components/PointBox.astro)

- `info` → 青系（ブラウザ対応・仕様補足）
- `tip` → 緑系（便利な使い方・ショートハンド）
- `warn` → 黄系（制約・ハマりポイント）

---

## 図解・ダイアグラムの作り方

### いつ図を入れるか

- **概念の対比**（旧来 vs 新しい仕組み）→ `<Figure>` か `<Compare>`
- **DOM や階層の関係性** → `<Figure>` の中にHTMLツリー図
- **時間軸・進行度・割合** → 棒グラフ・プログレスバー的な図
- コードだけで説明できる場合は図を入れない

### 図のスタイルルール

- 図専用のクラス名は **ファイル名プレフィックス + `-diag`** で始める（例: `cqd-`, `has-diag-`, `sda-diag-`）
- 色は CSS カスタムプロパティを使ってよい（`--color-css`, `--md-sys-color-primary` など）
- 図のサイズは固定幅にせず `max-width: 100%` で可変にする
- モバイルでは `grid-template-columns: 1fr` に折り返す

### 図の構成パターン（参考）

**比較図（左右2列）:**
```html
<Figure caption="...">
  <style>{` .xxx-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; } `}</style>
  <div class="xxx-wrap">
    <div><!-- 左 --></div>
    <div><!-- 右 --></div>
  </div>
</Figure>
```

**フロー図（A → B）:**
```html
<Figure caption="...">
  <div style="display:flex; align-items:center; gap:16px; justify-content:center;">
    <div><!-- 入力 --></div>
    <span style="font-size:1.5rem; color:#1a73e8;">→</span>
    <div><!-- 出力 --></div>
  </div>
</Figure>
```

**ツリー図（親子関係）:**
ノードを縦に並べ、高さ20px・幅2pxの `div` でコネクタを作り、`::after` で矢印を付ける（`has-selector.mdx` を参考にする）。

---

## ファイル変更が不要なもの

新しいトピックを追加するとき、**MDX ファイルを置くだけでよい**。以下は自動で機能する：

- トップページへのカード追加（検索・フィルター対象にも自動で入る）
- `/css/`・`/html/`・`/js/` のカテゴリページへの追加
- パンくずナビ・カテゴリバッジ

---

## スタイルのルール

- グローバル CSS は **[public/styles/global.css](public/styles/global.css) のみ**。`src/styles/global.css` も存在するが未使用（孤立ファイル）。スタイルを変更するときは必ず `public/styles/` を編集する。
- Tailwind は使用しない。
- デモ内の `<style>` はスコープがページ全体に影響するため、クラス名のプレフィックスは必須。プレフィックスはファイル名の先頭2〜3文字を使う（例: `container-queries.mdx` なら `.cq-`、`has-selector.mdx` なら `.has-`）。
- デザイントークンは CSS カスタムプロパティ（`--md-sys-color-primary` 等）を参照してよい。

### `[hidden]` 属性について

`public/styles/global.css` のリセットに以下が入っている：

```css
[hidden] {
  display: none !important;
}
```

**理由:** `.topic-card { display: flex }` のような author スタイルは UA スタイルシートの `[hidden] { display: none }` より優先されるため、`hidden` 属性が効かなくなる。`!important` で確実に上書きする。この行は削除しないこと。

---

## 参考にするコンテンツソース

鹿野 壮（@tonkotsuboy_com）さんの発信を参考にトピックを選ぶ：

- X（Twitter）: 最新のCSS・HTML仕様についての発信
- kano.codes: 記事・スライド
- Zenn・Qiita などの記事

取り上げるべきトピックの傾向：モダンCSS（新セレクター・新レイアウト・アニメーション）、HTML新要素、CSS単体でJSを代替できる機能。

---

## Astro v6 API — 間違えやすい箇所

このプロジェクトは Astro v5（Content Collections v2）を使用している。旧 API と混同しやすい点をまとめる。

### コンテンツコレクションの設定ファイル

```
src/content.config.ts   ← 正しい場所（v5）
src/content/config.ts   ← 古い場所（v4以前）、使用不可
```

### `glob` ローダーのインポート元

```ts
// ✅ 正しい
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// ❌ 間違い（glob は astro:content に存在しない）
import { defineCollection, z, glob } from 'astro:content';
```

### エントリーの ID とレンダリング

```ts
// ✅ 正しい（v5）
import { getCollection, render } from 'astro:content';
const { Content } = await render(topic);  // render() を単体でインポート
const url = `/css/${topic.id}`;           // slug ではなく id

// ❌ 間違い（v4 の書き方）
const { Content } = await topic.render(); // メソッドとして呼ばない
const url = `/css/${topic.slug}`;         // slug プロパティは存在しない
```

### ページファイルの getStaticPaths

```ts
// ✅ 正しい
export async function getStaticPaths() {
  const topics = await getCollection('css');
  return topics.map(topic => ({
    params: { slug: topic.id },  // id を使う
    props: { topic },
  }));
}
```

---

## 完成イメージの確認

作成後は `npm run dev`（ポート 4321）でローカル確認できる。ビルドは `npm run build`。
