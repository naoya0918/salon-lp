import type { Metadata } from "next";
// 雑誌風エディトリアルLPのためのフォント構成
// - Fraunces: 表情豊かな可変セリフ（見出し・装飾数字用）
// - Hanken Grotesk: 上質でニュートラルなモダンサンス（本文用）
// - Shippori Mincho: 気品ある明朝体（日本語用）
import { Fraunces, Hanken_Grotesk, Shippori_Mincho } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  // opsz: 光学サイズ（大きい文字はより繊細に）、SOFT: 角の丸み、WONK: 揺らぎ
  axes: ["opsz", "SOFT"],
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const shippori = Shippori_Mincho({
  weight: ["400", "500", "700"],
  variable: "--font-jp",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MAISON LUMIÈRE — 髪に、光と静けさを。",
  description:
    "東京・表参道の大人のためのヘアサロン MAISON LUMIÈRE。カット・カラー・髪質改善・ヘッドスパ。ご予約はオンラインで24時間受付。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // scroll-smooth: アンカーリンクをスムーススクロールに
    // フォント変数をhtml要素に束ねてCSS変数として全体で参照可能に
    <html
      lang="ja"
      className={`${fraunces.variable} ${hanken.variable} ${shippori.variable} scroll-smooth`}
    >
      <body className="min-h-screen antialiased bg-[var(--paper)] text-[var(--ink)] font-sans selection:bg-[var(--ink)] selection:text-[var(--paper)] grain-overlay">
        {children}
      </body>
    </html>
  );
}
