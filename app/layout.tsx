import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// 美容室LPのメタデータ（店名は仮。後で変更可能）
export const metadata: Metadata = {
  title: "Hair Salon - 予約・メニュー",
  description: "架空の美容室ランディングページ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // scroll-smooth: アンカーリンククリック時にスムーススクロールさせる
    <html lang="ja" className={`${geistSans.variable} scroll-smooth`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
