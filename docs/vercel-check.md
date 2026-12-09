# Vercel / 本番ドメイン チェック結果

調査日: 2026-12-09（追補反映済み）

---

## 1. Vercel 連携・プロジェクト状況

- **連携方式**: **Vercel ダッシュボード側の GitHub 連携（Git Integration）による自動デプロイ**
  - GitHub API の Deployments 履歴および Vercel ダッシュボード確認により、`vercel[bot]` による `main` ブランチ連動の Production 自動デプロイ（最新デプロイ: **Ready / `main`**）を確認済み。
- **リポジトリ側の設定**:
  - `vercel.json`: なし（Vercel ダッシュボード設定で運用）
  - `.gitignore`: `.vercel` の記載なし（現状は Git 連携のみのため実害はないが、将来 Vercel CLI を使う場合は `.vercel` 追記を推奨）
- **Vercel アカウント内のプロジェクト整理状況（2026-12-09 確認済み）**:
  - 他の Vercel プロジェクト（`scotch-compass` ×3、`pokemon-library`、`s-y-monster`）は 2026-12-09 にタケ様の決定で削除済み。
  - **現在残っているプロジェクトは `frontend-guide` のみ**。

---

## 2. 本番ドメイン（確定済み）

- **本番ドメイン**: **`https://frontend-guide-beige.vercel.app`**（Vercel ダッシュボードにて確認済み・独自ドメインなし）
- **最新 Production デプロイ**: Ready（`main` ブランチ）

---

## 3. URL 管理の一本化（実装済み）

従来、プレースホルダー URL（`https://frontend-lab.example.com`）が 3 箇所（`astro.config.mjs`、`src/layouts/BaseLayout.astro`、`public/robots.txt`）にハードコードされていましたが、本番ドメイン確定に伴い **`astro.config.mjs` の `site` を唯一の正本（Single Source of Truth）** として一本化しました。

| 対象ファイル | 変更内容 |
| :--- | :--- |
| `astro.config.mjs` | `site: 'https://frontend-guide-beige.vercel.app'` に更新（正本）。`@astrojs/sitemap` もこの値を参照 |
| `src/layouts/BaseLayout.astro` | ハードコードしていた `siteUrl` を廃止し、`Astro.site` を参照して canonical / OGP / JSON-LD を生成 |
| `src/pages/robots.txt.ts`（旧 `public/robots.txt` を置換） | ビルド時に `site` 引数から `Sitemap: https://frontend-guide-beige.vercel.app/sitemap-index.xml` を動的生成 |

これにより、将来独自ドメインを導入する場合も **`astro.config.mjs` の `site` を 1 行変えるだけ** で canonical / OGP / JSON-LD / sitemap / robots.txt がすべて自動追従します。

---

## 4. Vercel 側設定と GA4 環境変数

| 項目 | 設定値・状況 | 備考 |
| :--- | :--- | :--- |
| Framework Preset | `Astro` | 自動検出想定 |
| Package Manager | `pnpm` (`10.29.3`) | `package.json` の `packageManager` と `pnpm-lock.yaml` で自動認識 |
| Build Command | `pnpm run build`（または `pnpm build`） | 出力先 `./dist` |
| Output Directory | `dist` | Astro 静的ビルドのデフォルト |
| Node.js Version | `22.x` 以上 | `package.json` の `engines.node` は `>=22.12.0` |
| Production Branch | `main` | 確認済み（Ready） |
| Environment Variables | `PUBLIC_GA_MEASUREMENT_ID`（**Production のみ設定済み**） | 値: `G-7B24WRVKT3`（コード側にはハードコードせず環境変数参照） |

### 補足: `git log` による NEW トピック判定と Shallow Clone

`src/pages/index.astro` は `git log --follow --format=%aI` で各 MDX の初回コミット日を取得して「最近追加したトピック（NEW）」を判定しています。Vercel のデフォルト clone は shallow clone になる場合があるため、本番での NEW セクション表示が期待通りか一度確認いただくと安心です。

---

## 5. 残る任意確認事項（ダッシュボード側）

本番ドメイン・デプロイブランチ・GA4 環境変数は確定・対応済みのため、残る確認事項は以下の軽いチェックのみです。

1. **Node.js バージョン**: Settings → General → Node.js Version が `22.x` 以上になっているか（ビルドが通っていれば問題なし）
2. **NEW セクションの表示**: 本番（`https://frontend-guide-beige.vercel.app`）上で「最近追加したトピック」の表示が shallow clone の影響を受けていないか

---

## 6. 小さなドキュメント・ファイル不整合リスト

| 対象ファイル | 不整合の内容 | 対応状況 |
| :--- | :--- | :--- |
| `README.md`（8行目） | 「Astro v5」表記（実体は `astro ^6.3.7`） | 本 PR で `v6` へ修正済み |
| `public/robots.txt` | `https://frontend-lab.example.com` のまま | 本 PR で `src/pages/robots.txt.ts` 動的生成へ一本化済み |
| `CLAUDE.md`（457〜464行目・509行目） | 見出しは「Astro v6 API」だが本文に「Astro v5」、末尾に `npm run dev` / `npm run build` 表記 | 規約ファイルのためタケ様確認のうえ修正推奨 |
| `src/styles/global.css` | 721行の未使用ファイルが残存（正本は `public/styles/global.css`） | 誤編集防止のため削除可否を確認のうえ整理推奨 |
| `.gitignore` | `.vercel` が未記載 | 将来 Vercel CLI を利用する場合に追記推奨 |
