/**
 * lib/supabase/transform.ts
 *
 * DB の行（スネークケース）→ アプリ層の型（キャメルケース）への変換。
 * lib/articles.ts から呼ぶことで、ページ・コンポーネントは
 * DB の命名規則を意識しなくてよい。
 *
 * Supabase 移行時に lib/articles.ts の関数内でこれを使う。
 */

import type { Article } from "@/types";
import type { ArticleRow } from "@/types/database";

/**
 * ArticleRow (DB) → Article (アプリ層) の変換。
 * null になりうるカラムはフォールバック値を与える。
 */
export function rowToArticle(row: ArticleRow): Article {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt ?? "",
    body: row.body,
    genre: row.genre,
    author: row.author ?? "Unknown",
    publishedAt: row.published_at,
    coverImage: row.cover_image ?? undefined,
    readingTime: row.reading_time ?? 0,
  };
}

/**
 * ArticleRow[] → Article[] の変換（配列版）。
 */
export function rowsToArticles(rows: ArticleRow[]): Article[] {
  return rows.map(rowToArticle);
}
