import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticleBySlug, getAllArticles } from "@/lib/articles";
import { markdownToHtml } from "@/lib/markdown";
import ArticleBody from "@/components/ui/ArticleBody";
import Link from "next/link";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = await getAllArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Not Found" };
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const bodyHtml = markdownToHtml(article.body);
  const date = new Date(article.publishedAt).toLocaleDateString("ja-JP", {
    year: "numeric", month: "long", day: "numeric",
  });

  return (
    <div style={{ backgroundColor: "var(--bg)", minHeight: "100vh" }}>

      {/* ── Hero ──────────────────────────────────────── */}
      <div
        className="max-w-2xl mx-auto px-6 md:px-8 pt-16 md:pt-24 pb-14 md:pb-20"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        {/* ジャンル + メタ */}
        <div className="flex flex-wrap items-center gap-4 mb-8 md:mb-10"
          style={{ fontFamily: "var(--font-mono)" }}>
          <Link
            href="/genres"
            className="article-genre-tag"
            style={{
              fontSize: "0.6rem", letterSpacing: "0.22em",
              textTransform: "uppercase", color: "var(--accent)",
              border: "1px solid var(--accent)", padding: "3px 10px", lineHeight: "1.8",
            }}
          >
            {article.genre}
          </Link>
          <span style={{ fontSize: "0.65rem", letterSpacing: "0.08em", color: "var(--muted-light)" }}>
            {date}
          </span>
          <span style={{ fontSize: "0.65rem", letterSpacing: "0.08em", color: "var(--muted-light)" }}>
            {article.readingTime}&thinsp;min read
          </span>
        </div>

        {/* タイトル */}
        <h1 className="mb-8 md:mb-10" style={{
          fontFamily: "var(--font-display)", fontWeight: 700,
          fontSize: "clamp(1.6rem, 4vw, 2.75rem)", lineHeight: 1.25,
          letterSpacing: "-0.01em", color: "var(--fg)",
        }}>
          {article.title}
        </h1>

        {/* リード文 */}
        <p className="mb-8 md:mb-10" style={{
          fontFamily: "var(--font-body)",
          fontSize: "clamp(0.9375rem, 1.5vw, 1.0625rem)", lineHeight: 1.95,
          color: "var(--muted)", borderLeft: "2px solid var(--accent)",
          paddingLeft: "1.25rem", letterSpacing: "0.01em",
        }}>
          {article.excerpt}
        </p>

        {/* 著者 */}
        <p style={{
          fontFamily: "var(--font-mono)", fontSize: "0.6rem",
          letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--muted-light)",
        }}>
          By&nbsp;{article.author}
        </p>
      </div>

      {/* ── 本文 ────────────────────────────────────────── */}
      <div className="max-w-2xl mx-auto px-6 md:px-8 py-14 md:py-20">
        <ArticleBody html={bodyHtml} />
      </div>

      {/* ── フッターナビ ──────────────────────────────── */}
      <div className="max-w-2xl mx-auto px-6 md:px-8 py-10 md:py-14"
        style={{ borderTop: "1px solid var(--border)" }}>
        <Link href="/" className="nav-link" style={{
          fontFamily: "var(--font-mono)", fontSize: "0.6rem",
          letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--muted)",
        }}>
          ← Back to Home
        </Link>
      </div>

    </div>
  );
}
