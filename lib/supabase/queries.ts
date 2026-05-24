/**
 * lib/supabase/queries.ts
 *
 * Supabase へのクエリを集約したモジュール。
 * - 直接ページから呼ばない（lib/articles.ts 経由で使う）
 * - 成功時は Article[] | Article | null を返す
 * - 失敗時は null を返す（throw しない → フォールバック側で判断）
 */

import type { Article } from "@/types";
import { createServerClient } from "@/lib/supabase/server";
import { rowsToArticles, rowToArticle } from "@/lib/supabase/transform";

// ─── 内部ヘルパー ────────────────────────────────────────────

/**
 * 環境変数の存在だけを確認し、未設定なら false を返す。
 * クライアント生成前に呼ぶことで不要なエラーを防ぐ。
 */
function isSupabaseConfigured(): boolean {
  return (
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  );
}

// ─── クエリ関数 ───────────────────────────────────────────────

/**
 * 全記事を published_at 降順で取得。
 * 失敗時は null を返す。
 */
export async function fetchAllArticles(): Promise<Article[] | null> {
  if (!isSupabaseConfigured()) return null;

  try {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .order("published_at", { ascending: false });

    if (error) {
      console.error("[Supabase] fetchAllArticles:", error.message);
      return null;
    }

    return rowsToArticles(data);
  } catch (err) {
    console.error("[Supabase] fetchAllArticles (unexpected):", err);
    return null;
  }
}

/**
 * slug で1件取得。
 * 存在しない場合・失敗時はどちらも null を返す。
 */
export async function fetchArticleBySlug(slug: string): Promise<Article | null> {
  if (!isSupabaseConfigured()) return null;

  try {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .eq("slug", slug)
      .single();

    if (error) {
      // PGRST116 = 0件ヒット（not found）→ エラーログ不要
      if (error.code !== "PGRST116") {
        console.error("[Supabase] fetchArticleBySlug:", error.message);
      }
      return null;
    }

    return rowToArticle(data);
  } catch (err) {
    console.error("[Supabase] fetchArticleBySlug (unexpected):", err);
    return null;
  }
}

/**
 * genre 名で記事一覧を取得。published_at 降順。
 * 失敗時は null を返す。
 */
export async function fetchArticlesByGenre(genre: string): Promise<Article[] | null> {
  if (!isSupabaseConfigured()) return null;

  try {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .eq("genre", genre)
      .order("published_at", { ascending: false });

    if (error) {
      console.error("[Supabase] fetchArticlesByGenre:", error.message);
      return null;
    }

    return rowsToArticles(data);
  } catch (err) {
    console.error("[Supabase] fetchArticlesByGenre (unexpected):", err);
    return null;
  }
}
