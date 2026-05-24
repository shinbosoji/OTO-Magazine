import Link from "next/link";
import type { Article } from "@/types";

interface Props {
  article: Article;
  variant?: "light"; // dark は廃止。互換性のため型だけ残す
}

export default function ArticleCard({ article }: Props) {
  const date = new Date(article.publishedAt).toLocaleDateString("ja-JP", {
    year: "numeric", month: "2-digit", day: "2-digit",
  });

  return (
    <article className="card-line" style={{ borderBottom: "1px solid var(--border)" }}>
      <Link
        href={`/articles/${article.slug}`}
        className="group block py-10 pl-5 pr-1"
      >
        {/* ジャンル + メタ */}
        <div className="flex flex-wrap items-center gap-3 mb-4"
          style={{ fontFamily: "var(--font-mono)" }}>
          <span style={{
            fontSize: "0.6rem", letterSpacing: "0.22em", textTransform: "uppercase",
            color: "var(--accent)", border: "1px solid var(--accent)",
            padding: "2px 8px", lineHeight: "1.8",
          }}>
            {article.genre}
          </span>
          <span style={{ fontSize: "0.65rem", letterSpacing: "0.08em", color: "var(--muted-light)" }}>
            {date}
          </span>
          <span style={{ fontSize: "0.65rem", letterSpacing: "0.08em", color: "var(--muted-light)" }}>
            {article.readingTime}&thinsp;min
          </span>
        </div>

        {/* タイトル */}
        <h2 className="mb-4 group-hover:text-[var(--accent-mid)] transition-colors"
          style={{
            fontFamily: "var(--font-display)", fontWeight: 700,
            fontSize: "clamp(1.1rem, 2.2vw, 1.35rem)", lineHeight: 1.45,
            letterSpacing: "0.005em", color: "var(--fg)",
            transitionDuration: "var(--duration-base)",
          }}>
          {article.title}
        </h2>

        {/* 概要 */}
        <p className="mb-5 line-clamp-2" style={{
          fontFamily: "var(--font-body)", fontSize: "0.875rem",
          lineHeight: 1.85, letterSpacing: "0.01em", color: "var(--muted)",
        }}>
          {article.excerpt}
        </p>

        {/* 著者 */}
        <p style={{
          fontFamily: "var(--font-mono)", fontSize: "0.6rem",
          letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--muted-light)",
        }}>
          By&nbsp;{article.author}
        </p>
      </Link>
    </article>
  );
}
