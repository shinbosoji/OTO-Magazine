"use server";

/**
 * app/admin/actions.ts
 *
 * 管理画面から呼ばれる Server Actions。
 * - フォームバリデーション
 * - generateArticle() の呼び出し
 * - 将来: Supabase への保存もここに追加する
 */

import type { GenerateRequest, GenerateResult, Genre, WriterId } from "@/types";
import { generateArticle } from "@/lib/ai/generate";
import { WRITERS } from "@/lib/ai/writers";

// ── バリデーション用定数 ─────────────────────────────────

const VALID_WRITER_IDS = WRITERS.map((w) => w.id) as WriterId[];

// ── Server Action の戻り値型 ──────────────────────────────

export type GenerateActionResult =
  | { ok: true;  result: GenerateResult; request: GenerateRequest }
  | { ok: false; error: string };

// ── Action ───────────────────────────────────────────────

/**
 * フォームから呼ばれる記事生成 Action。
 * FormData を受け取り、バリデーション後に generateArticle() を呼ぶ。
 */
export async function generateArticleAction(
  formData: FormData
): Promise<GenerateActionResult> {
  const title    = (formData.get("title")    as string | null)?.trim() ?? "";
  const genre    = (formData.get("genre")    as string | null)?.trim() ?? "";
  const writerId = (formData.get("writerId") as string | null)?.trim() ?? "";

  // ── バリデーション ──────────────────────────────────
  if (!title)    return { ok: false, error: "タイトルを入力してください。" };
  if (title.length > 100)
                 return { ok: false, error: "タイトルは100字以内で入力してください。" };
  if (!genre)    return { ok: false, error: "ジャンルを選択してください。" };
  if (!writerId) return { ok: false, error: "記者を選択してください。" };

  if (!VALID_WRITER_IDS.includes(writerId as WriterId)) {
    return { ok: false, error: "無効な記者IDです。" };
  }

  const request: GenerateRequest = {
    title,
    genre: genre as Genre,
    writerId: writerId as WriterId,
  };

  try {
    const result = await generateArticle(request);
    return { ok: true, result, request };
  } catch (err) {
    const message = err instanceof Error ? err.message : "不明なエラーが発生しました。";
    return { ok: false, error: `生成に失敗しました: ${message}` };
  }
}
