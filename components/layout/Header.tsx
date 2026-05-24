import Link from "next/link";

export default function Header() {
  return (
    <header
      className="header-blur sticky top-0 z-50"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">

        {/* ── Logotype ──────────────────────────────────── */}
        <Link href="/" aria-label="OTO Magazine トップへ">
          <div className="flex flex-col leading-none gap-[3px]">
            <span
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--accent)",
                fontSize: "1.5rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                lineHeight: 1,
              }}
            >
              OTO
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--muted-light)",
                fontSize: "0.6rem",
                letterSpacing: "0.38em",
                lineHeight: 1,
                textTransform: "uppercase",
              }}
            >
              Magazine
            </span>
          </div>
        </Link>

        {/* ── Navigation ────────────────────────────────── */}
        <nav aria-label="メインナビゲーション">
          <ul
            className="flex items-center gap-8"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.65rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
            }}
          >
            <li>
              <Link
                href="/"
                className="nav-link"
                style={{ color: "var(--muted)" }}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/genres"
                className="nav-link"
                style={{ color: "var(--muted)" }}
              >
                Genres
              </Link>
            </li>
          </ul>
        </nav>

      </div>
    </header>
  );
}
