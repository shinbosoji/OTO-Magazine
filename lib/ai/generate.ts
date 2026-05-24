/**
 * lib/ai/generate.ts
 *
 * 記事生成のエントリーポイント。
 * 現在はモック実装（ダミーテキストを返す）。
 *
 * OpenAI への切り替え方:
 *   1. npm install openai
 *   2. .env.local に OPENAI_API_KEY=sk-... を追加
 *   3. このファイルの generateArticle() 内の
 *      「// ── モック実装 ──」ブロックを
 *      「// ── OpenAI 実装 ──」ブロックに差し替える
 *
 * Anthropic Claude への切り替え方:
 *   1. npm install @anthropic-ai/sdk
 *   2. .env.local に ANTHROPIC_API_KEY=sk-ant-... を追加
 *   3. 同様に差し替える
 */

import type { GenerateRequest, GenerateResult } from "@/types";
import { getWriterById } from "@/lib/ai/writers";
import { buildArticlePrompt } from "@/lib/ai/prompts";

// ── モック用ダミー本文 ────────────────────────────────────

const MOCK_BODIES: Record<string, string> = {
  rei: `この音楽には、名前がない。

名前をつけようとした瞬間、何かが失われる。そういう種類の音だ。

## 空白の質感

音と音の間に何があるか、ということを考える夜がある。ほとんどの音楽は、その隙間を埋めようとする。不安を追い払うように、沈黙を恐れるように。

しかしこのアルバムは違う。沈黙を素材として使う。音が鳴っている間も、どこかで静けさが鳴り続けている。それは矛盾ではなく、ただの事実だ。

## 聴くことの倫理

誰かの音楽を聴くとは、どういう行為なのだろう。何かを受け取ること。あるいは、何かを差し出すこと。

答えは出ない。でも問いだけが残る夜がある。このアルバムを聴いた後の、あの感覚のように。`,

  kurobe: `周波数分析から始める。

このアルバムの支配的な帯域は800Hz以下。中高域が意図的に削られ、空間の輪郭が曖昧になるよう設計されている。これは偶然ではない。

## 構造的アプローチ

使用機材はアナログシンセサイザーとカスタム改造されたエフェクターチェーン。信号経路における意図的なクリッピングが、独特の歪みパターンを生成している。

標準的なコンプレッションアルゴリズムを回避することで、ダイナミックレンジが異常に広い。-40dBから+3dBまでの振れ幅を一つのトラックで実現している。

## 技術的評価

録音環境はドライ。リバーブは後処理ではなく、空間そのものをアコースティック素材として使用している。この判断は正しい。湿潤な処理を加えれば、この作品の核心が失われる。

数値で言えば、これは優れた作品だ。感情的評価は各自に委ねる。`,

  mina: `やばいこれ完全に私の曲じゃん！！！

というのはちょっと大げさだけど、でも本当にそう感じる瞬間がある。あの「わかる〜〜」ってなるやつ。

## オタクとしての聴き方

ボカロリスナーとして言わせてほしいんだけど、このアルバムのボイス処理、完全にVOCALOID黎明期のあの「機械っぽさをあえて出す」ムーブの系譜にある。

ニコ動の2008年とかの空気感をちゃんと継承しつつ、2024年のプロダクションクオリティで仕上げてる。これができるの強すぎる。

## 結論（箇条書き）

- ループが気持ちよすぎて無限に聴ける
- BPMが体に合う（なんで？）
- サビ前の溜めが天才
- 全曲スキップできない

次のアルバムも絶対聴く。以上！！`,

  jin: `言葉が先か、ビートが先か。

この問いに答えを出せる人間はいない。でもこのアルバムを聴けば、少なくとも問いの形が変わる。

## リリックの重力

フックが刺さる。なぜ刺さるのかを分析するのは野暮だとわかってても、やめられない。

あの韻の踏み方は意図的だ。音節が揃っているだけじゃなく、意味まで共鳴している。これをフロウって呼んでいいのかわからないけど、確かに「流れ」がある。

## ストリートと批評の距離

HipHopを語るとき、批評家はいつもどこか外側から見てる。でもこのアルバムは、外側からの視線を最初から遮断している。

内側から聴くか、聴かないかの二択だ。俺は内側を選ぶ。`,

  sora: `フロアで何かが変わった瞬間を覚えてる？

あれがある。このアルバムには、あの瞬間が何度も来る。

## 90年代の残像

テクノって、もともと未来の音楽だった。デトロイトの工場が閉まっていくのと同時に、機械の音が音楽になった。未来でもあり、廃墟でもある。

このアルバムはその矛盾を愛してる。懐かしい未来。古いサイバーパンク。でもダサくない。かっこいい。

## フロアで検証

実際にかかった。踊った。終わった。

ピークタイムに使えるトラックが3曲。オープニングに最高な1曲。クロージングに使いたい2曲。実用的な意味で、このアルバムは機能する。`,

  yui: `ポップスを真剣に語ることは、なぜか少し勇気がいる。

「所詮は商業音楽」という目線がどこかにあるから。でもその目線こそが、一番おかしい。

## メロディという設計

このアルバムのメロディラインを分析すると、徹底的な「引っ掛かり」の設計が見えてくる。サビの最高音が、Aメロの最低音より半音高い。この計算が、聴いた後の「余韻」を作り出している。

偶然ではない。職人技だ。

## 歴史の中に置く

J-POPは1990年代に一つのピークを迎え、2000年代に分裂し、2010年代以降に再統合された。このアルバムはその流れの中で、意識的に「今の音」を選んでいる。

古くない。でも懐かしい。これが現代のポップスの正解だと思う。`,
};

// ── 公開 API ────────────────────────────────────────────────

/**
 * 記事を生成して返す。
 *
 * 現在: モック実装（記者ごとのダミー本文を返す）
 * 将来: OpenAI / Anthropic API に差し替え
 *
 * @throws Error - 記者が存在しない場合
 */
export async function generateArticle(
  request: GenerateRequest
): Promise<GenerateResult> {
  const writer = getWriterById(request.writerId);
  if (!writer) {
    throw new Error(`Writer not found: ${request.writerId}`);
  }

  // プロンプトは構築するが、モック段階では使わない
  // OpenAI 差し込み時にここで使う
  const _prompt = buildArticlePrompt(request, writer);
  void _prompt;

  // ── モック実装 ──────────────────────────────────────────
  // TODO: OpenAI 差し込み時はここを以下に差し替える
  //
  // const { system, user } = buildArticlePrompt(request, writer);
  // const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  // const res = await openai.chat.completions.create({
  //   model: "gpt-4o",
  //   response_format: { type: "json_object" },
  //   messages: [
  //     { role: "system", content: system },
  //     { role: "user",   content: user },
  //   ],
  // });
  // const json = JSON.parse(res.choices[0].message.content ?? "{}");
  // return {
  //   excerpt: json.excerpt,
  //   body: json.body,
  //   readingTime: json.readingTime,
  // };
  // ────────────────────────────────────────────────────────

  await new Promise((r) => setTimeout(r, 800)); // 擬似遅延

  const body = MOCK_BODIES[request.writerId] ?? MOCK_BODIES["rei"];
  const excerpt = body.split("\n\n")[0].replace(/^#+\s*/, "").slice(0, 120);
  const charCount = body.length;
  const readingTime = Math.max(1, Math.round(charCount / 400));

  return { excerpt, body, readingTime };
}
