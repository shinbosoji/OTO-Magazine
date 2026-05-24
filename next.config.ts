import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ── 画像最適化 ──────────────────────────────────────────────
  // Supabase Storage や外部 CDN の画像を next/image で最適化する場合に追記する
  // images: {
  //   remotePatterns: [
  //     { protocol: "https", hostname: "*.supabase.co" },
  //   ],
  // },

  // ── ビルド設定 ───────────────────────────────────────────────
  // TypeScript エラーをビルド時に必ず検出する（デフォルト false にはしない）
  typescript: { ignoreBuildErrors: false },

  // ── セキュリティヘッダー ─────────────────────────────────────
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options",  value: "nosniff" },
          { key: "X-Frame-Options",         value: "DENY" },
          { key: "Referrer-Policy",         value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy",      value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
