"use client";

import { useState, useTransition } from "react";
import type { Writer, Genre, GenerateResult, GenerateRequest } from "@/types";
import { generateArticleAction } from "@/app/admin/actions";

interface Props {
  writers: Writer[];
  genres: Genre[];
}

// ── 生成結果の表示 ────────────────────────────────────────

function ResultPanel({
  result,
  request,
  writers,
}: {
  result: GenerateResult;
  request: GenerateRequest;
  writers: Writer[];
}) {
  const writer = writers.find((w) => w.id === request.writerId);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result.body);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="mt-10"
      style={{ borderTop: "1px solid var(--border)", paddingTop: "32px" }}
    >
      {/* メタ情報 */}
      <div className="flex flex-wrap items-center gap-4 mb-6"
        style={{ fontFamily: "var(--font-mono)" }}>
        <span style={{
          fontSize: "0.6rem", letterSpacing: "0.22em", textTransform: "uppercase",
          color: "var(--accent)", border: "1px solid var(--accent)", padding: "2px 8px",
        }}>
          {request.genre}
        </span>
        <span style={{ fontSize: "0.65rem", color: "var(--muted-light)", letterSpacing: "0.08em" }}>
          By {writer?.name}
        </span>
        <span style={{ fontSize: "0.65rem", color: "var(--muted-light)", letterSpacing: "0.08em" }}>
          {result.readingTime} min read
        </span>
      </div>

      {/* タイトル */}
      <h2 style={{
        fontFamily: "var(--font-display)", fontWeight: 700,
        fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)", lineHeight: 1.3,
        color: "var(--fg)", marginBottom: "16px",
      }}>
        {request.title}
      </h2>

      {/* 概要 */}
      <p style={{
        fontFamily: "var(--font-body)", fontSize: "0.9375rem", lineHeight: 1.85,
        color: "var(--muted)", borderLeft: "2px solid var(--accent)",
        paddingLeft: "1rem", marginBottom: "24px",
      }}>
        {result.excerpt}
      </p>

      {/* 本文（raw Markdown） */}
      <div style={{
        background: "var(--surface)", border: "1px solid var(--border)",
        padding: "20px", position: "relative",
      }}>
        <div className="flex items-center justify-between mb-3">
          <span style={{
            fontFamily: "var(--font-mono)", fontSize: "0.58rem",
            letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--muted-light)",
          }}>
            本文 (Markdown)
          </span>
          <button
            onClick={handleCopy}
            style={{
              fontFamily: "var(--font-mono)", fontSize: "0.58rem",
              letterSpacing: "0.15em", textTransform: "uppercase",
              color: copied ? "var(--accent)" : "var(--muted)",
              background: "none", border: "none", cursor: "pointer",
              transition: "color 0.2s",
            }}
          >
            {copied ? "✓ Copied" : "Copy"}
          </button>
        </div>
        <pre style={{
          fontFamily: "var(--font-mono)", fontSize: "0.78rem",
          lineHeight: 1.75, color: "var(--fg)", whiteSpace: "pre-wrap",
          wordBreak: "break-all", margin: 0,
        }}>
          {result.body}
        </pre>
      </div>

      {/* 注記 */}
      <p style={{
        fontFamily: "var(--font-mono)", fontSize: "0.58rem",
        letterSpacing: "0.1em", color: "var(--muted-light)", marginTop: "12px",
      }}>
        ※ 現在はモック生成です。OpenAI接続後は実際のAIテキストが返ります。
      </p>
    </div>
  );
}

// ── メインフォーム ────────────────────────────────────────

export default function AdminForm({ writers, genres }: Props) {
  const [isPending, startTransition] = useTransition();
  const [error, setError]   = useState<string | null>(null);
  const [generated, setGenerated] = useState<{
    result: GenerateResult;
    request: GenerateRequest;
  } | null>(null);

  // ジャンル選択に連動して推奨記者をハイライト
  const [selectedGenre,  setSelectedGenre]  = useState<string>("");
  const [selectedWriter, setSelectedWriter] = useState<string>("");

  const recommendedWriterIds = writers
    .filter((w) => w.genres.includes(selectedGenre as Genre))
    .map((w) => w.id);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setGenerated(null);

    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const res = await generateArticleAction(formData);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setGenerated({ result: res.result, request: res.request });
    });
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "10px 14px",
    border: "1px solid var(--border)", background: "var(--bg)",
    fontFamily: "var(--font-body)", fontSize: "0.9375rem", color: "var(--fg)",
    outline: "none", transition: "border-color 0.18s",
  };

  const labelStyle: React.CSSProperties = {
    display: "block", fontFamily: "var(--font-mono)",
    fontSize: "0.6rem", letterSpacing: "0.25em",
    textTransform: "uppercase", color: "var(--muted-light)",
    marginBottom: "8px",
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-7">

          {/* タイトル */}
          <div>
            <label htmlFor="title" style={labelStyle}>Title</label>
            <input
              id="title" name="title" type="text"
              placeholder="例: Aphex Twin新作に宿る沈黙の設計"
              style={inputStyle}
              onFocus={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; }}
              onBlur={(e)  => { e.currentTarget.style.borderColor = "var(--border)"; }}
            />
          </div>

          {/* ジャンル */}
          <div>
            <label htmlFor="genre" style={labelStyle}>Genre</label>
            <select
              id="genre" name="genre"
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              style={{ ...inputStyle, cursor: "pointer" }}
              onFocus={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; }}
              onBlur={(e)  => { e.currentTarget.style.borderColor = "var(--border)"; }}
            >
              <option value="">— ジャンルを選択 —</option>
              {genres.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          {/* 記者 */}
          <div>
            <label style={labelStyle}>Writer</label>
            {selectedGenre && recommendedWriterIds.length > 0 && (
              <p style={{
                fontFamily: "var(--font-mono)", fontSize: "0.58rem",
                letterSpacing: "0.1em", color: "var(--accent)",
                marginBottom: "10px",
              }}>
                ★ {selectedGenre} の担当記者
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {writers.map((w) => {
                const isRecommended = recommendedWriterIds.includes(w.id);
                const isSelected    = selectedWriter === w.id;
                return (
                  <label
                    key={w.id}
                    style={{
                      display: "flex", alignItems: "flex-start", gap: "12px",
                      padding: "12px 14px", cursor: "pointer",
                      border: `1px solid ${isSelected ? "var(--accent)" : isRecommended ? "var(--accent-mid)" : "var(--border)"}`,
                      background: isSelected ? "var(--surface)" : "transparent",
                      transition: "border-color 0.18s, background 0.18s",
                    }}
                  >
                    <input
                      type="radio" name="writerId" value={w.id}
                      checked={isSelected}
                      onChange={() => setSelectedWriter(w.id)}
                      style={{ marginTop: "3px", accentColor: "var(--accent)", flexShrink: 0 }}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div style={{
                        fontFamily: "var(--font-body)", fontSize: "0.9375rem",
                        fontWeight: 400, color: "var(--fg)", marginBottom: "4px",
                      }}>
                        {w.name}
                        {isRecommended && (
                          <span style={{
                            fontFamily: "var(--font-mono)", fontSize: "0.55rem",
                            letterSpacing: "0.15em", color: "var(--accent)",
                            marginLeft: "8px", textTransform: "uppercase",
                          }}>
                            担当
                          </span>
                        )}
                      </div>
                      <div style={{
                        fontFamily: "var(--font-mono)", fontSize: "0.58rem",
                        color: "var(--muted-light)", letterSpacing: "0.05em",
                      }}>
                        {w.personality.join(" · ")}
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* エラー */}
          {error && (
            <p style={{
              fontFamily: "var(--font-mono)", fontSize: "0.7rem",
              color: "#c0392b", letterSpacing: "0.05em",
              padding: "10px 14px", border: "1px solid #e74c3c",
              background: "#fdf0ef",
            }}>
              {error}
            </p>
          )}

          {/* Submit */}
          <div>
            <button
              type="submit"
              disabled={isPending}
              style={{
                fontFamily: "var(--font-mono)", fontSize: "0.65rem",
                letterSpacing: "0.25em", textTransform: "uppercase",
                padding: "14px 32px",
                background: isPending ? "var(--muted-light)" : "var(--accent)",
                color: "#fff", border: "none", cursor: isPending ? "not-allowed" : "pointer",
                transition: "background 0.2s",
              }}
            >
              {isPending ? "Generating..." : "Generate Article"}
            </button>
          </div>
        </div>
      </form>

      {/* 生成結果 */}
      {generated && (
        <ResultPanel
          result={generated.result}
          request={generated.request}
          writers={writers}
        />
      )}
    </div>
  );
}
