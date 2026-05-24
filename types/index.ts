export type Genre =
  | "Rap"
  | "Rock"
  | "J-POP"
  | "K-POP"
  | "EDM"
  | "R&B"
  | "Jazz"
  | "Shoegaze"
  | "Metal"
  | "Anison"
  | "Vocaloid"
  | "Noise"
  | "Breakcore"
  | "Hyperpop"
  | "Ambient"
  | "Dream Pop"
  | "Vaporwave"
  | "Folk/Ethnic"
  | "Religious"
  | "Experimental"
  | "Electronic"
  | "Drum and Bass"
  | "Techno"
  | "House";

/**
 * Article — Supabase移行時は `articles` テーブルの行と1:1対応させる想定。
 * カラム名はスネークケース(published_at 等)になるが、
 * lib/articles.ts でキャメルケースに変換して返す。
 */
export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;          // Markdown 形式の本文
  genre: Genre;
  author: string;
  publishedAt: string;   // ISO 8601 date string (DB: published_at)
  coverImage?: string;   // DB: cover_image
  readingTime: number;   // minutes (DB: reading_time)
}

export interface GenreInfo {
  name: Genre;
  slug: string;
  description: string;
  articleCount: number;
}

// ── AI 記事生成 ────────────────────────────────────────────

/** 記者ID。将来的に DB の writers テーブルと対応させる想定 */
export type WriterId = "rei" | "kurobe" | "mina" | "jin" | "sora" | "yui";

/** 記者の定義 */
export interface Writer {
  id: WriterId;
  name: string;               // 表示名
  genres: Genre[];            // 担当ジャンル
  personality: string[];      // 文体・性格のキーワード
  styleGuide: string;         // プロンプトに埋め込む文体指示（日本語）
}

/** AI 記事生成リクエスト */
export interface GenerateRequest {
  title: string;
  genre: Genre;
  writerId: WriterId;
}

/** AI 記事生成レスポンス */
export interface GenerateResult {
  excerpt: string;
  body: string;               // Markdown
  readingTime: number;        // 推定読了時間（分）
}
