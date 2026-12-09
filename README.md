# Frontend Lab

モダンな CSS・HTML・Web API をサンプル付きで解説するサイト。  
本番 URL: https://frontend-guide-beige.vercel.app  
Astro + MDX 製。スタイルはマテリアルデザイン準拠のプレーン CSS。

## 技術スタック

- [Astro](https://astro.build/) v6
- MDX
- プレーン CSS（マテリアルデザイン準拠）

## コマンド

プロジェクトルートで実行:

| コマンド                  | 内容                                      |
| :------------------------ | :---------------------------------------- |
| `pnpm install`            | 依存パッケージのインストール              |
| `pnpm run dev`            | 開発サーバー起動 (`localhost:4321`)       |
| `pnpm run build`          | 本番ビルド (`./dist/`)                    |
| `pnpm run preview`        | ビルド結果のローカルプレビュー            |
| `pnpm run astro ...`      | Astro CLI コマンドの実行                  |

## 環境変数（GA4 アクセス解析）

Google Analytics 4（GA4）は、環境変数 `PUBLIC_GA_MEASUREMENT_ID` から測定IDを読み込む実装になっています（測定IDはコードへハードコードしません）。  
未設定の場合やローカル開発時（`pnpm run dev`）は計測タグを出力しません。

- **Vercel Production 設定状況**: `PUBLIC_GA_MEASUREMENT_ID` は **Vercel Production に設定済み**です（Preview / Development には設定せず、開発・検証アクセスが本番計測へ混ざるのを防いでいます）。

### 測定IDを変更・再設定したい場合（Vercel）

1. Vercel ダッシュボードで `frontend-guide` プロジェクトを開き、**Settings → Environment Variables** へ移動します。
2. `PUBLIC_GA_MEASUREMENT_ID` の値を更新し、対象環境が **Production のみ** になっていることを確認して保存します。
3. **Deployments** タブから最新の本番デプロイを **Redeploy**（または `main` へマージして自動デプロイ）すると反映されます。

GA4 の確認手順や日々の見方は [docs/ga4-guide.md](docs/ga4-guide.md) を参照してください。
