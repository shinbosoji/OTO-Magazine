/**
 * lib/supabase/client.ts
 *
 * クライアントサイド専用の Supabase クライアント。
 * "use client" の Client Components から呼ぶ。
 * 現時点では使用箇所なし。将来のリアルタイム購読・検索などで使う想定。
 *
 * 使い方:
 *   "use client";
 *   import { createBrowserClient } from "@/lib/supabase/client";
 *   const supabase = createBrowserClient();
 */

"use client";

import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

/**
 * ブラウザ環境用クライアント。
 * NEXT_PUBLIC_ 変数はビルド時にバンドルに埋め込まれるため、
 * クライアントサイドでも参照可能。
 */
export function createBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error(
      "Supabase の環境変数が設定されていません。.env.local を確認してください。"
    );
  }

  return createClient<Database>(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
