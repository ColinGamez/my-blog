import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Colinの開発日記",
  description:
    "Nintendo サービス（TVii・Miiverse 等）の紹介・開発記録",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="font-sans min-h-screen">{children}</body>
    </html>
  );
}
