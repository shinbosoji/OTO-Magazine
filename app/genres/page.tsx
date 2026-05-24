import type { Metadata } from "next";
import GenrePill from "@/components/ui/GenrePill";
import { getAllGenres } from "@/lib/genres";

export const metadata: Metadata = {
  title: "Genres — OTO Magazine",
  description:
    "Shoegaze, Noise, Ambient, Rap, Electronic など全24ジャンルの音楽批評・レビューを収録。OTO Magazineのジャンル一覧。",
};

export default async function GenresPage() {
  const genres = await getAllGenres();
  const total  = genres.reduce((acc, g) => acc + g.articleCount, 0);

  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <div className="mb-16" style={{ borderBottom: "1px solid var(--border)", paddingBottom: "40px" }}>
        <p
          className="text-[10px] uppercase tracking-[0.4em] mb-4"
          style={{ fontFamily: "var(--font-mono)", color: "var(--muted)" }}
        >
          Browse
        </p>
        <h1
          className="text-5xl mb-4"
          style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
        >
          Genres
        </h1>
        <p className="text-sm" style={{ fontFamily: "var(--font-mono)", color: "var(--muted)" }}>
          {genres.length} genres &nbsp;·&nbsp; {total} articles
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {genres.map((genre) => (
          <GenrePill key={genre.slug} genre={genre} />
        ))}
      </div>
    </div>
  );
}
