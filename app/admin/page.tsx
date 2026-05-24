import type { Metadata } from "next";
import Link from "next/link";
import { WRITERS } from "@/lib/ai/writers";
import { GENRES } from "@/data/dummy";
import AdminForm from "@/app/admin/_components/AdminForm";

export const metadata: Metadata = {
  title: "Admin — OTO Magazine",
  robots: { index: false, follow: false }, // 検索エンジンに載せない
};

export default function AdminPage() {
  return (
    <div style={{ backgroundColor: "var(--bg)", minHeight: "100vh" }}>
      <div className="max-w-2xl mx-auto px-6 md:px-8 py-16 md:py-24">

        {/* ── ページヘッダー ──────────────────────────── */}
        <div className="mb-12" style={{ borderBottom: "1px solid var(--border)", paddingBottom: "32px" }}>
          <p style={{
            fontFamily: "var(--font-mono)", fontSize: "0.6rem",
            letterSpacing: "0.35em", textTransform: "uppercase",
            color: "var(--muted-light)", marginBottom: "16px",
          }}>
            <Link href="/" className="nav-link">OTO Magazine</Link>
            <span className="mx-3" style={{ color: "var(--border-dark)" }}>/</span>
            <span style={{ color: "var(--muted)" }}>Admin</span>
          </p>

          <h1 style={{
            fontFamily: "var(--font-display)", fontWeight: 700,
            fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", lineHeight: 1.2,
            letterSpacing: "-0.01em", color: "var(--fg)", marginBottom: "10px",
          }}>
            Generate Article
          </h1>

          <p style={{
            fontFamily: "var(--font-body)", fontSize: "0.875rem",
            lineHeight: 1.8, color: "var(--muted)",
          }}>
            タイトル・ジャンル・記者を選んで記事を生成します。<br />
            現在はモック生成です。OpenAI 接続後に実際のAIテキストが返ります。
          </p>
        </div>

        {/* ── フォーム ────────────────────────────────── */}
        <AdminForm writers={WRITERS} genres={[...GENRES]} />

      </div>
    </div>
  );
}
