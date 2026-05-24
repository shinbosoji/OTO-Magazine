/**
 * lib/markdown.ts
 *
 * 外部依存なしの最小限 Markdown → HTML 変換。
 * Supabase 移行後も本文が Markdown 形式なら引き続き使える。
 * 本格的なレンダリングが必要になったら remark/rehype に差し替える。
 */

export function markdownToHtml(md: string): string {
  let html = md
    // h2
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    // h3
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    // bold
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    // italic
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    // 空行を段落区切りに
    .split(/\n{2,}/)
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return "";
      if (trimmed.startsWith("<h")) return trimmed;
      return `<p>${trimmed.replace(/\n/g, "<br>")}</p>`;
    })
    .filter(Boolean)
    .join("\n");

  return html;
}
