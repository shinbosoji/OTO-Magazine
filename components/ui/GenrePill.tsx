import Link from "next/link";
import type { GenreInfo } from "@/types";

interface Props {
  genre: GenreInfo;
}

export default function GenrePill({ genre }: Props) {
  return (
    <Link
      href={`/genres/${genre.slug}`}
      className="genre-pill group block"
      style={{
        border: "1px solid var(--border)",
        padding: "14px 16px",
      }}
    >
      <div className="flex items-baseline justify-between gap-3">
        <span
          className="leading-tight transition-colors group-hover:text-[var(--accent)]"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.9375rem",
            letterSpacing: "0.01em",
            color: "var(--fg)",
            transitionDuration: "var(--duration-fast)",
            transitionTimingFunction: "var(--ease-out)",
          }}
        >
          {genre.name}
        </span>
        <span style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.6rem",
          letterSpacing: "0.1em",
          color: "var(--muted-light)",
          flexShrink: 0,
        }}>
          {genre.articleCount}
        </span>
      </div>
    </Link>
  );
}
