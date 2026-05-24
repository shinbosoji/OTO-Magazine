/**
 * lib/genres.ts
 *
 * ジャンルデータへのアクセスを一元管理するモジュール。
 * Supabase 移行時はこのファイルの実装を差し替えるだけでよい。
 *
 * slug ↔ Genre 変換の正規ロジックもここに置く。
 * ページ・コンポーネントは genreToSlug / slugToGenre を直接呼ばない。
 */

import type { Genre, GenreInfo } from "@/types";
import { GENRE_INFO, genreToSlug } from "@/data/dummy";

/** 全ジャンル情報を返す */
export async function getAllGenres(): Promise<GenreInfo[]> {
  return GENRE_INFO;
}

/**
 * slug から GenreInfo を1件取得。
 * 存在しなければ null。
 */
export async function getGenreBySlug(slug: string): Promise<GenreInfo | null> {
  return GENRE_INFO.find((g) => g.slug === slug) ?? null;
}

/**
 * Genre 名 → slug の変換（定数管理の単一窓口）。
 * Supabase 移行後も同じインターフェースで使える。
 */
export { genreToSlug };

/**
 * slug → Genre 名の逆引き。
 * 存在しない slug は null を返す。
 */
export function slugToGenre(slug: string): Genre | null {
  return GENRE_INFO.find((g) => g.slug === slug)?.name ?? null;
}

/**
 * generateStaticParams 用: 全ジャンル slug を返す。
 */
export async function getAllGenreSlugs(): Promise<string[]> {
  return GENRE_INFO.map((g) => g.slug);
}
