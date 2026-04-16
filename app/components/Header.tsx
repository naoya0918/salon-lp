"use client";

// ヘッダー: 雑誌的な薄い帯＋上質なハンバーガー。スクロールに応じて背景を変化
// 理由: 固定ヘッダーが主張しすぎないよう、透明→クリーム薄重ねの二段構成にする
import { useEffect, useState } from "react";

const navLinks = [
  { href: "#menu", label: "Menu", jp: "メニュー", num: "01" },
  { href: "#access", label: "Access", jp: "アクセス", num: "02" },
  { href: "#reservation", label: "Reserve", jp: "ご予約", num: "03" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // スクロール位置に応じてヘッダー背景を切り替え
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[var(--paper)]/85 backdrop-blur-md border-b border-[var(--bone)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[92rem] mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        {/* ロゴ: セリフ体のロゴマーク */}
        <a href="#" className="group flex items-baseline gap-2">
          <span className="display-serif text-[1.35rem] md:text-[1.55rem] tracking-tight">
            Maison
          </span>
          <span className="display-serif-italic text-[1.1rem] md:text-[1.25rem] text-[var(--brass)]">
            Lumière
          </span>
        </a>

        {/* デスクトップナビ */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group flex items-baseline gap-2"
            >
              <span className="text-[10px] tracking-[0.3em] text-[var(--ink-faint)] font-medium">
                {link.num}
              </span>
              <span className="link-underline text-[0.78rem] tracking-[0.22em] uppercase font-medium text-[var(--ink)]">
                {link.label}
              </span>
            </a>
          ))}
          <a
            href="#reservation"
            className="ml-4 inline-flex items-center gap-2 bg-[var(--ink)] text-[var(--paper)] px-5 py-2.5 text-[0.72rem] tracking-[0.28em] uppercase hover:bg-[var(--brass)] transition-colors duration-500"
          >
            Book
            <span className="text-[var(--brass-light)] group-hover:text-[var(--paper)]">→</span>
          </a>
        </nav>

        {/* ハンバーガー（モバイル） */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="メニューを開く"
          aria-expanded={isOpen}
        >
          <span
            className={`block w-6 h-px bg-[var(--ink)] transition-transform duration-300 ${
              isOpen ? "rotate-45 translate-y-[6px]" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-[var(--ink)] transition-opacity duration-300 ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-[var(--ink)] transition-transform duration-300 ${
              isOpen ? "-rotate-45 -translate-y-[6px]" : ""
            }`}
          />
        </button>
      </div>

      {/* モバイルメニュー: 上からスライドダウン */}
      <nav
        className={`md:hidden overflow-hidden transition-[max-height] duration-500 ease-out bg-[var(--paper)] border-t border-[var(--bone)] ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex items-baseline justify-between border-b border-[var(--bone)] pb-3"
              onClick={() => setIsOpen(false)}
            >
              <span className="flex items-baseline gap-3">
                <span className="text-[10px] tracking-[0.3em] text-[var(--ink-faint)]">
                  {link.num}
                </span>
                <span className="text-sm tracking-[0.2em] uppercase">
                  {link.label}
                </span>
              </span>
              <span className="display-jp text-xs text-[var(--ink-faint)]">
                {link.jp}
              </span>
            </a>
          ))}
          <a
            href="#reservation"
            onClick={() => setIsOpen(false)}
            className="block text-center mt-4 bg-[var(--ink)] text-[var(--paper)] px-5 py-3 text-[0.72rem] tracking-[0.28em] uppercase"
          >
            Book a Session
          </a>
        </div>
      </nav>
    </header>
  );
}
