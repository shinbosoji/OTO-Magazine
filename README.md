# OTO Magazine

実験音楽・アンダーグラウンドカルチャー・批評を扱う音楽メディア。  
Shoegaze / Noise / Ambient / Rap / Electronic ほか全 24 ジャンルを収録。

## 技術スタック

| カテゴリ | 技術 |
|---|---|
| フレームワーク | Next.js 16 (App Router) |
| 言語 | TypeScript 5 (strict) |
| スタイル | Tailwind CSS 4 |
| データベース | Supabase (PostgreSQL) |
| デプロイ | Vercel |

## ディレクトリ構成

```
oto-magazine/
├── app/
│   ├── layout.tsx              # ルートレイアウト・OGP メタデータ
│   ├── page.tsx                # トップページ
│   ├── articles/[slug]/        # 個別記事ページ
│   └── genres/
│       ├── page.tsx            # ジャンル一覧
│       └── [slug]/page.tsx     # ジャンル別記事一覧
├── components/
│   ├── layout/Header.tsx       # 共通ヘッダー
│   └── ui/
│       ├── ArticleCard.tsx     # 記事カード（light/dark variant）
│       ├── ArticleBody.tsx     # 記事本文レンダラー
│       └── GenrePill.tsx       # ジャンルリンク
├── lib/
│   ├── articles.ts             # 記事データアクセス層（公開 API）
│   ├── genres.ts               # ジャンルデータアクセス層（公開 API）
│   ├── markdown.ts             # Markdown → HTML 変換
│   └── supabase/
│       ├── server.ts           # サーバー用 Supabase クライアント
│       ├── client.ts           # ブラウザ用 Supabase クライアント
│       ├── queries.ts          # Supabase クエリ実体
│       └── transform.ts        # DB 行 → アプリ層型 変換
├── types/
│   ├── index.ts                # アプリ層の型（Article / Genre 等）
│   └── database.ts             # DB 層の型（ArticleRow / Database）
├── data/
│   └── dummy.ts                # フォールバック用ダミーデータ
└── supabase/
    └── migrations/
        ├── 0001_create_articles.sql  # テーブル定義 + RLS
        └── 0002_seed_articles.sql    # シードデータ
```

## ローカル開発

```bash
# 1. リポジトリをクローン
git clone <your-repo-url>
cd oto-magazine

# 2. 依存パッケージをインストール
npm install

# 3. 環境変数を設定
cp .env.example .env.local
# .env.local を編集して Supabase の値を入力

# 4. 開発サーバーを起動
npm run dev
# → http://localhost:3000
```

> **Supabase 未設定の場合:** 自動的にダミーデータへフォールバックします。  
> 開発中は `console.warn` でフォールバックしたことが通知されます。

## Supabase セットアップ

### 1. テーブル作成

Supabase ダッシュボード → **SQL Editor** で以下を順番に実行:

```
supabase/migrations/0001_create_articles.sql   # テーブル・インデックス・RLS
supabase/migrations/0002_seed_articles.sql     # サンプルデータ（任意）
```

### 2. 環境変数の取得

Supabase ダッシュボード → **Settings → API** から:

| 変数名 | 取得場所 |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Project API keys → anon public |

## Vercel デプロイ

### 1. Vercel にプロジェクトを追加

1. [vercel.com/new](https://vercel.com/new) を開く
2. GitHub リポジトリをインポート
3. Framework Preset が **Next.js** になっていることを確認
4. **Deploy** をクリック（まず初回デプロイ）

### 2. 環境変数を設定

Vercel ダッシュボード → プロジェクト → **Settings → Environment Variables** で以下を追加:

| 変数名 | 値 | 環境 |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxx.supabase.co` | Production / Preview / Development |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJ...` | Production / Preview / Development |
| `NEXT_PUBLIC_SITE_URL` | `https://your-site.vercel.app` | Production |

### 3. 再デプロイ

環境変数設定後、**Deployments → Redeploy** で反映。

### 4. 動作確認

- `/` トップページが表示される
- `/genres` ジャンル一覧が表示される
- `/genres/shoegaze` など個別ジャンルページが表示される
- `/articles/mbv-loveless-revisited` など記事ページが表示される

## データフローと切り替えロジック

```
lib/articles.ts の各関数
  ↓
  Supabase 環境変数あり？
  ├─ Yes → lib/supabase/queries.ts で fetch
  │           ├─ 成功 → Supabase データを返す
  │           └─ エラー → null → ダミーデータにフォールバック
  └─ No  → null → ダミーデータにフォールバック
```

ページ・コンポーネントはこの切り替えを意識しません。

## 今後の拡張予定

- [ ] 記事投稿フォーム（管理ページ）
- [ ] ジャンル別ページの Supabase 対応
- [ ] 全文検索
- [ ] OGP 画像（`opengraph-image.tsx`）
