import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://oto-magazine.vercel.app";
const SITE_NAME = "OTO Magazine";
const SITE_DESCRIPTION =
  "実験音楽・アンダーグラウンドカルチャー・批評を扱う音楽メディア。Shoegaze, Noise, Ambient, Rap, Electronic ほか全24ジャンルを収録。";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    locale: "ja_JP",
  },
  twitter: {
    card: "summary",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
