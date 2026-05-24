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
