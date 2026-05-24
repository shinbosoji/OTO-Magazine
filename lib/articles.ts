/**
 * lib/articles.ts
 *
 * 記事データへのアクセスを一元管理するモジュール。
 * 公開インターフェース（関数シグネチャ）は変更しない。
 *
 * 優先順位:
 *   1. Supabase（環境変数が設定されており、fetch が成功した場合）
 *   2. ダミーデータ（Supabase 未設定 or fetch 失敗時のフォールバック）
 *
 * ページ・コンポーネントはこの切り替えを意識しなくてよい。
 */

import type { Article } from "@/types";
import { DUMMY_ARTICLES } from "@/data/dummy";
import {
  fetchAllArticles,
  fetchArticleBySlug,
  fetchArticlesByGenre,
} from "@/lib/supabase/queries";

// ─── フォールバックヘルパー ───────────────────────────────────

/**
 * Supabase の結果が null（未設定 or エラー）だった場合に
 * dummy データへ切り替える共通処理。
 * 開発中は console.warn でフォールバックしたことを通知する。
 */
function withDummyFallback<T>(
  supabaseResult: T | null,
  dummyResult: T,
  context: string
): T {
  if (supabaseResult !== null) return supabaseResult;

  if (process.env.NODE_ENV === "development") {
    console.warn(
      `[articles] ${context}: Supabase 未設定またはエラー → ダミーデータを使用`
    );
  }
  return dummyResult;
}

// ─── 公開 API ────────────────────────────────────────────────

/** 全記事を返す（published_at 降順） */
export async function getAllArticles(): Promise<Article[]> {
  const result = await fetchAllArticles();
  return withDummyFallback(result, DUMMY_ARTICLES, "getAllArticles");
}

/** slug で1件取得。存在しなければ null */
export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const result = await fetchArticleBySlug(slug);

  // Supabase が設定済みで null → 記事が存在しない（404）
  // Supabase が未設定（フォールバック対象）→ dummy から探す
  if (result !== null) return result;

  const isConfigured =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  if (isConfigured) {
    // 設定済みだが null → 記事が本当に存在しない
    return null;
  }

  // 未設定 → dummy からフォールバック
  if (process.env.NODE_ENV === "development") {
    console.warn(
      "[articles] getArticleBySlug: Supabase 未設定 → ダミーデータを使用"
    );
  }
  return DUMMY_ARTICLES.find((a) => a.slug === slug) ?? null;
}

/** genre 名で記事一覧を絞り込んで返す */
export async function getArticlesByGenre(genre: string): Promise<Article[]> {
  const result = await fetchArticlesByGenre(genre);
  return withDummyFallback(
    result,
    DUMMY_ARTICLES.filter((a) => a.genre === genre),
    "getArticlesByGenre"
  );
}
