"use client";

// IntersectionObserverでスクロール到達時に子要素を可視化するクライアントコンポーネント
// 理由: 純粋なCSSのみだとスクロール連動アニメーションは制限があり、
//       軽量なJSで data-visible="true" を付与する方式が最も確実
import { useEffect, useRef, createElement } from "react";

type RevealProps = {
  children: React.ReactNode;
  delay?: number;        // 遅延ミリ秒（段階的なスタガー用）
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "article";
};

export default function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: RevealProps) {
  // 内包するHTML要素へのref。汎用のHTMLElementで型をまとめる
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // 画面に15%以上入ったらフェードアップ発火
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "true");
            observer.unobserve(entry.target); // 一度表示したら監視解除
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -80px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // createElementで動的タグ生成。これにより特定のHTMLElement型に縛られないためrefも通る
  return createElement(
    as,
    {
      ref,
      "data-reveal": true,
      style: { "--reveal-delay": `${delay}ms` } as React.CSSProperties,
      className,
    },
    children
  );
}
