/**
 * lib/supabase/server.ts
 *
 * サーバーサイド専用の Supabase クライアント。
 * Server Components・Route Handlers・generateStaticParams から呼ぶ。
 * "use client" のファイルからは絶対に import しないこと。
 *
 * 使い方:
 *   import { createServerClient } from "@/lib/supabase/server";
 *   const supabase = createServerClient();
 *   const { data, error } = await supabase.from("articles").select("*");
 */

import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

/**
 * 環境変数の存在チェックを行い、型安全なクライアントを返す。
 * 環境変数が未設定の場合は明示的にエラーを throw する。
 */
export function createServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error(
      [
        "Supabase の環境変数が設定されていません。",
        ".env.example を参考に .env.local を作成してください。",
        "  NEXT_PUBLIC_SUPABASE_URL",
        "  NEXT_PUBLIC_SUPABASE_ANON_KEY",
      ].join("\n")
    );
  }

  return createClient<Database>(url, key, {
    auth: {
      // 認証不要のため自動リフレッシュ・セッション永続化は無効化
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
