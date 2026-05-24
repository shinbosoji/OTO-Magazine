/**
 * lib/ai/prompts.ts
 *
 * AI へ渡すプロンプトの構築を担当するモジュール。
 * - generate.ts から呼ばれる
 * - OpenAI / Anthropic どちらに切り替えても、ここだけ変更すればよい
 */

import type { GenerateRequest } from "@/types";
import type { Writer } from "@/types";

export interface BuiltPrompt {
  system: string;
  user: string;
}

/**
 * 記事生成用のプロンプトを構築して返す。
 *
 * OpenAI 差し込み時の使い方:
 *   const { system, user } = buildArticlePrompt(request, writer);
 *   const res = await openai.chat.completions.create({
 *     model: "gpt-4o",
 *     messages: [
 *       { role: "system", content: system },
 *       { role: "user",   content: user },
 *     ],
 *   });
 */
export function buildArticlePrompt(
  request: GenerateRequest,
  writer: Writer
): BuiltPrompt {
  const system = `
あなたは音楽メディア「OTO Magazine」の記者です。
以下の文体指示に従って日本語で記事を執筆してください。

【文体指示】
${writer.styleGuide}

【出力形式】
以下のJSON形式で返してください。JSONのみ。前置きや説明は不要。
{
  "excerpt": "記事の導入文（100〜150字）",
  "body": "本文（Markdown形式、1500〜2500字、見出しは##を使用）",
  "readingTime": 推定読了時間の数値（分）
}
`.trim();

  const user = `
以下の条件で音楽批評記事を書いてください。

タイトル: ${request.title}
ジャンル: ${request.genre}
記者: ${writer.name}

・本文は Markdown 形式（## で見出し、段落は空行で区切る）
・見出しは2〜3個
・情報源や事実は架空でよい（フィクションとして執筆）
・読了時間の目安は本文の文字数から算出する（400字/分）
`.trim();

  return { system, user };
}
