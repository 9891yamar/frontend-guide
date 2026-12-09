# Vercel / 本番ドメイン チェック結果

調査日: 2026-12-09

---

## 1. Vercel 連携の形

- **連携方式**: **Vercel の GitHub 連携（Git Integration）による自動デプロイ**
  - GitHub API の Deployments 履歴を確認したところ、`vercel[bot]` により `Production` 環境へ自動デプロイされている（直近: `2026-07-20`）。
- **リポジトリ側の手がかり**:
  - `vercel.json`: なし（Astro プロジェクトとして Vercel の自動検出・ダッシュボード設定で運用されていると推定）
  - `.gitignore`: `.vercel` の記載なし（現状は Git 連携のみのため問題ないが、将来 Vercel CLI を使う場合は `.vercel` を追記しておくと安全）
  - `README.md` / `CLAUDE.md`: Vercel や本番ドメインに関する記述なし

---

## 2. 本番ドメインの調査結果（未確定・要確認）

- GitHub リポジトリの `homepage` 設定: `https://frontend-guide-beige.vercel.app`
- 最新デプロイメントの URL（デプロイ固有）: `https://frontend-guide-qs09tm9nn-9891yamars-projects.vercel.app`
- **判断**: 独自ドメインを割り当てる予定があるか、`https://frontend-guide-beige.vercel.app` を正式な本番URLとして確定してよいかリポジトリからは判断できないため、**本番ドメインは「要確認」とし、コード内の URL は差し替えず据え置き**としています。

### プレースホルダー URL（`https://frontend-lab.example.com`）が残っている箇所

現在、以下の **3箇所** にプレースホルダー URL がハードコードされており、canonical / OGP / JSON-LD / sitemap / robots.txt がすべて `frontend-lab.example.com` 基準になっています。

1. `astro.config.mjs`（16行目）: `site: 'https://frontend-lab.example.com'`
2. `src/layouts/BaseLayout.astro`（18行目）: `const siteUrl = 'https://frontend-lab.example.com';`
3. `public/robots.txt`（4行目）: `Sitemap: https://frontend-lab.example.com/sitemap-index.xml`

---

## 3. URL 管理の一本化提案（本番ドメイン確定後に実施）

ドメイン確定後、`astro.config.mjs` の `site` を唯一の正本（Single Source of Truth）とし、他 2 箇所からハードコードをなくす構成を提案します。

### ① `astro.config.mjs`（正本）

```js
export default defineConfig({
  site: 'https://<確定した本番ドメイン>',
  integrations: [mdx(), sitemap()],
  // ...
});
```

### ② `src/layouts/BaseLayout.astro`（`Astro.site` を参照）

```ts
// 変更前
const siteUrl = 'https://frontend-lab.example.com';
const canonicalUrl = new URL(currentPath, siteUrl).href;

// 変更後（astro.config.mjs の site を参照）
const siteUrl = Astro.site?.origin ?? Astro.url.origin;
const canonicalUrl = new URL(currentPath, Astro.site ?? Astro.url).href;
```

- `Astro.site` は Astro 標準 API であり、`astro.config.mjs` の `site` から `URL` インスタンスを自動供給します。
- OGP 画像（`ogImage`）や JSON-LD の `url` もすべてこの `siteUrl` / `canonicalUrl` を参照するだけで整合します。

### ③ `public/robots.txt` → `src/pages/robots.txt.ts` による動的生成（任意・推奨）

静的ファイル `public/robots.txt` を削除し、ビルド時に `Astro.site`（`site` 引数）から生成するようにすると、ドメイン変更時の修正漏れを完全に防げます。

```ts
// src/pages/robots.txt.ts
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const sitemapUrl = new URL('sitemap-index.xml', site ?? 'https://frontend-lab.example.com').href;
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
```

---

## 4. Vercel 側で必要になる設定の洗い出し

| 項目 | 想定設定値 | 備考 |
| :--- | :--- | :--- |
| Framework Preset | `Astro` | 自動検出想定 |
| Package Manager | `pnpm` (`10.29.3`) | `package.json` の `packageManager` と `pnpm-lock.yaml` で自動認識 |
| Install Command | `pnpm install` | デフォルトで可 |
| Build Command | `pnpm run build`（または `pnpm build`） | 出力先は `./dist` |
| Output Directory | `dist` | Astro 静的ビルドのデフォルト |
| Node.js Version | `22.x` 以上 | `package.json` の `engines.node` は `>=22.12.0` |
| Environment Variables | `PUBLIC_GA_MEASUREMENT_ID` | **Production 環境のみ**に設定（Preview / Development に設定すると開発中アクセスが混入するため外す） |

### 補足: `git log` による NEW トピック判定と Shallow Clone

`src/pages/index.astro` は `git log --follow --format=%aI` で各 MDX の初回コミット日を取得して「最近追加したトピック（NEW）」を判定しています。Vercel のデフォルト clone は shallow clone（履歴が浅い状態）になるため、全記事の追加日が最新コミット日と誤認される／履歴が取れない可能性があります。ダッシュボード側の実挙動（NEW セクションの表示）を一度確認いただくのがおすすめです。

---

## 5. タケ様に確認が必要なリスト（Vercel ダッシュボード側）

以下はリポジトリからは確認できないため、Vercel ダッシュボードまたは運用方針のご確認をお願いします。

1. **本番ドメイン**: `https://frontend-guide-beige.vercel.app` を正式な本番URLとしてコードに設定してよいか、それとも今後独自ドメインを紐づける予定があるか？
2. **Node.js バージョン**: Vercel プロジェクトの Settings → General → Node.js Version が `22.x` 以上になっているか？
3. **ビルド設定**: Framework Preset が `Astro`、Build Command が `pnpm run build`（またはデフォルト）、Output Directory が `dist` になっているか？
4. **デプロイブランチ・Preview Deploy**: Production Branch が `main` になっており、PR 作成時に Preview Deploy が自動生成される設定になっているか？
5. **GA4 環境変数の登録先（ID 発行後）**: Settings → Environment Variables に `PUBLIC_GA_MEASUREMENT_ID` を **Production のみ**チェックを入れて登録し、再デプロイいただけるか？（手順詳細は `docs/ga4-guide.md` に記載）
6. **NEW セクションの表示確認**: 本番（Vercel ビルド）上でトップページの「最近追加したトピック」が意図通りの件数で表示されているか？（shallow clone 影響の確認）

---

## 6. 見つかった小さなドキュメント・ファイル不整合リスト

| 対象ファイル | 不整合の内容 | 対応方針 |
| :--- | :--- | :--- |
| `README.md`（8行目） | 「Astro v5」と記載されているが、`package.json` の実体は `astro ^6.3.7`（v6） | `feat/ga4` PR で `v6` へ修正し、GA4 環境変数手順も追記 |
| `CLAUDE.md`（457〜464行目・509行目） | 見出しは「Astro v6 API」だが本文に「Astro v5」と記載。末尾コマンドも `npm run dev` / `npm run build` になっている（実体は `pnpm`） | 規約ファイルのためタケ様確認のうえ修正推奨（今回は一覧報告に留める） |
| `src/styles/global.css` | 721行の未使用ファイルが残存（正本は `public/styles/global.css`）。誤編集の原因になりやすい | 削除しても問題ないか確認のうえ整理推奨 |
| `public/robots.txt` | `Sitemap:` が `https://frontend-lab.example.com/sitemap-index.xml` のまま | 本番ドメイン確定時に `astro.config.mjs` とあわせて一本化 |
| `.gitignore` | `.vercel` が未記載 | 将来 Vercel CLI を利用する場合に備え追記推奨 |
