"use client";

// ハンバーガーメニューの開閉に useState を使うため Client Component
import { useState } from "react";

// ナビゲーションリンクの定義（アンカーリンクでスムーススクロール）
const navLinks = [
  { href: "#menu", label: "メニュー" },
  { href: "#access", label: "アクセス" },
  { href: "#reservation", label: "ご予約" },
];

// ヘッダー: ロゴ + ナビゲーション + モバイルハンバーガーメニュー
export default function Header() {
  // モバイルメニューの開閉状態
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm shadow-sm">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* ロゴ（店名。仮テキスト） */}
        <a href="#" className="text-xl font-bold tracking-wide">
          Hair Salon
        </a>

        {/* デスクトップナビ（md以上で表示） */}
        <nav className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-700 hover:text-black transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* ハンバーガーボタン（md未満で表示） */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="メニューを開く"
          aria-expanded={isOpen}
        >
          {/* 3本線アイコン。isOpenでX形に変形 */}
          <span
            className={`block w-6 h-0.5 bg-gray-700 transition-transform ${
              isOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-gray-700 transition-opacity ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-gray-700 transition-transform ${
              isOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* モバイルメニュー（開閉） */}
      {isOpen && (
        <nav className="md:hidden bg-white border-t">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
