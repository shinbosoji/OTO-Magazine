/**
 * types/database.ts
 *
 * Supabase テーブル構造を TypeScript で表現したファイル。
 *
 * ルール:
 *  - カラム名はDBのスネークケースをそのまま使う (created_at など)
 *  - アプリ層の型 (types/index.ts) とは分離する
 *  - ページ・コンポーネントはこの型を直接使わない
 *    → lib/articles.ts がアプリ層型に変換して返す
 *
 * Supabase CLI で自動生成する場合:
 *   npx supabase gen types typescript --project-id <id> > types/database.ts
 * その場合はこのファイルを上書きしてよい。
 */

import type { Genre } from "@/types";

// ─── テーブル行の型 ────────────────────────────────────────────

/**
 * articles テーブルの1行。
 * SELECT * で返ってくる形そのまま。
 */
export interface ArticleRow {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  body: string;
  genre: Genre;           // DB上は text 型だが、アプリ層で Genre に絞る
  author: string | null;
  published_at: string;   // timestamptz → ISO 8601 string
  cover_image: string | null;
  reading_time: number | null;
  created_at: string;
}

// ─── Supabase Database 型 (Database['public']['Tables'] 形式) ─

/**
 * @supabase/supabase-js の createClient<Database> に渡す型。
 * テーブルを追加するたびにここに追記する。
 */
export interface Database {
  public: {
    Tables: {
      articles: {
        Row: ArticleRow;
        Insert: Omit<ArticleRow, "id" | "created_at"> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Omit<ArticleRow, "id" | "created_at">>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
