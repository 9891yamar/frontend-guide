# Frontend Lab

モダンな CSS・HTML・Web API をサンプル付きで解説するサイト。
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

Google Analytics 4（GA4）を有効にするには、環境変数 `PUBLIC_GA_MEASUREMENT_ID` に測定ID（`G-XXXXXXXXXX`）を設定します。
未設定の場合やローカル開発時（`pnpm run dev`）は計測タグを出力しません。

### Vercel での設定手順

1. Vercel ダッシュボードで対象プロジェクトを開き、**Settings → Environment Variables** へ移動します。
2. Key に `PUBLIC_GA_MEASUREMENT_ID`、Value に GA4 の測定ID（`G-XXXXXXXXXX`）を入力します。
3. 対象環境は **Production のみ** にチェックを入れて保存します（Preview / Development にテストアクセスが混ざるのを防ぐため）。
4. **Deployments** タブから最新の本番デプロイを **Redeploy** すると計測が開始されます。

詳しい設定チェックリストや日々の見方は [docs/ga4-guide.md](docs/ga4-guide.md) を参照してください。
