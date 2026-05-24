import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getGenreBySlug, getAllGenreSlugs } from "@/lib/genres";
import { getArticlesByGenre } from "@/lib/articles";
import ArticleCard from "@/components/ui/ArticleCard";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllGenreSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const genre = await getGenreBySlug(slug);
  if (!genre) return { title: "Not Found" };
  return { title: genre.name, description: genre.description };
}

export default async function GenreDetailPage({ params }: Props) {
  const { slug }  = await params;
  const genre     = await getGenreBySlug(slug);
  if (!genre) notFound();

  const articles = await getArticlesByGenre(genre.name);

  return (
    <div style={{ backgroundColor: "var(--bg)", minHeight: "100vh" }}>

      {/* ── ページヘッダー ──────────────────────────────── */}
      <div className="max-w-3xl mx-auto px-6 md:px-8 pt-16 md:pt-24 pb-12 md:pb-16"
        style={{ borderBottom: "1px solid var(--border)" }}>

        {/* パンくず */}
        <p className="mb-8 md:mb-10" style={{
          fontFamily: "var(--font-mono)", fontSize: "0.6rem",
          letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--muted-light)",
        }}>
          <Link href="/genres" className="nav-link">Genres</Link>
          <span className="mx-3" style={{ color: "var(--border-dark)" }}>/</span>
          <span style={{ color: "var(--muted)" }}>{genre.name}</span>
        </p>

        {/* ジャンル名 */}
        <h1 className="mb-6" style={{
          fontFamily: "var(--font-display)", fontWeight: 700,
          fontSize: "clamp(2rem, 5vw, 3.5rem)", lineHeight: 1.15,
          letterSpacing: "-0.01em", color: "var(--fg)",
        }}>
          {genre.name}
        </h1>

        {/* 説明 */}
        {genre.description && (
          <p className="mb-6 max-w-lg" style={{
            fontFamily: "var(--font-body)", fontSize: "0.9375rem",
            lineHeight: 1.9, color: "var(--muted)", letterSpacing: "0.01em",
          }}>
            {genre.description}
          </p>
        )}

        {/* 記事数 */}
        <p style={{
          fontFamily: "var(--font-mono)", fontSize: "0.6rem",
          letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--muted-light)",
        }}>
          {articles.length === 0
            ? "— no articles yet —"
            : `${articles.length} article${articles.length > 1 ? "s" : ""}`}
        </p>
      </div>

      {/* ── 記事一覧 ────────────────────────────────────── */}
      <div className="max-w-3xl mx-auto px-6 md:px-8">
        {articles.length === 0 ? (
          <div className="py-24 md:py-32 text-center">
            <p style={{
              fontFamily: "var(--font-mono)", fontSize: "0.65rem",
              letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--muted-light)",
            }}>
              記事はまだありません。
            </p>
          </div>
        ) : (
          articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))
        )}
      </div>

      {/* ── フッターナビ ─────────────────────────────────── */}
      <div className="max-w-3xl mx-auto px-6 md:px-8 py-10 md:py-14"
        style={{ borderTop: "1px solid var(--border)" }}>
        <Link href="/genres" className="nav-link" style={{
          fontFamily: "var(--font-mono)", fontSize: "0.6rem",
          letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--muted)",
        }}>
          ← All Genres
        </Link>
      </div>

    </div>
  );
}
