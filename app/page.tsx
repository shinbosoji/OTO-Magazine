import type { Metadata } from "next";
import ArticleCard from "@/components/ui/ArticleCard";
import GenrePill from "@/components/ui/GenrePill";
import { getAllArticles } from "@/lib/articles";
import { getAllGenres } from "@/lib/genres";

export const metadata: Metadata = {
  title: "OTO Magazine",
  description:
    "実験音楽・アンダーグラウンドカルチャー・批評を扱う音楽メディア。Shoegaze, Noise, Ambient, Rap, Electronic ほか全24ジャンルを収録。",
};

export default async function HomePage() {
  const [allArticles, allGenres] = await Promise.all([
    getAllArticles(),
    getAllGenres(),
  ]);

  const featured  = allArticles[0];
  const recent    = allArticles.slice(1);
  const topGenres = allGenres.slice(0, 8);

  if (!featured) {
    return (
      <div className="max-w-5xl mx-auto px-6 md:px-10 py-40 text-center">
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--muted-light)" }}>
          No articles yet.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-10">

      {/* ── Featured ─────────────────────────────────── */}
      <section
        className="py-24 md:py-32"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        {/* eyebrow */}
        <p
          className="mb-8"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.6rem",
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "var(--muted-light)",
          }}
        >
          Featured
        </p>

        <a href={`/articles/${featured.slug}`} className="group block">
          {/* ジャンル + メタ */}
          <div className="flex flex-wrap items-center gap-4 mb-7"
            style={{ fontFamily: "var(--font-mono)" }}>
            <span
              style={{
                fontSize: "0.6rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--accent)",
                border: "1px solid var(--accent)",
                padding: "3px 10px",
                lineHeight: "1.8",
              }}
            >
              {featured.genre}
            </span>
            <span style={{ fontSize: "0.65rem", color: "var(--muted-light)", letterSpacing: "0.08em" }}>
              {featured.readingTime}&thinsp;min read
            </span>
          </div>

          {/* タイトル */}
          <h1
            className="mb-7 transition-colors group-hover:text-[var(--accent-mid)]"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(1.75rem, 4.5vw, 3.25rem)",
              lineHeight: 1.25,
              letterSpacing: "-0.01em",
              color: "var(--fg)",
              transitionDuration: "var(--duration-base)",
              transitionTimingFunction: "var(--ease-out)",
            }}
          >
            {featured.title}
          </h1>

          {/* 概要 */}
          <p
            className="mb-8 max-w-2xl"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.9375rem, 1.5vw, 1.0625rem)",
              lineHeight: 1.9,
              color: "var(--muted)",
              letterSpacing: "0.01em",
            }}
          >
            {featured.excerpt}
          </p>

          {/* 著者 + 日付 */}
          <p style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.6rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--muted-light)",
          }}>
            By&nbsp;{featured.author}
            &emsp;—&emsp;
            {new Date(featured.publishedAt).toLocaleDateString("ja-JP")}
          </p>
        </a>
      </section>

      {/* ── 2カラム: 記事 + ジャンル ──────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_260px] gap-0 md:gap-20">

        {/* 記事一覧 */}
        <section>
          {recent.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </section>

        {/* サイドバー */}
        <aside className="py-16 md:py-12 md:border-l md:pl-8"
          style={{ borderColor: "var(--border)" }}>
          <p
            className="mb-6"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6rem",
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color: "var(--muted-light)",
              paddingBottom: "12px",
              borderBottom: "1px solid var(--border)",
            }}
          >
            Genres
          </p>

          <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
            {topGenres.map((genre) => (
              <GenrePill key={genre.slug} genre={genre} />
            ))}
          </div>

          <a
            href="/genres"
            className="nav-link mt-6 inline-block"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--muted)",
            }}
          >
            All Genres →
          </a>
        </aside>
      </div>

    </div>
  );
}
