"use client";

// メニュー: 古典的なレストランメニュー風のドットリーダー表現
// タブは下線のみの「エディトリアル」スタイルで箱感を消す
import { useState } from "react";
import {
  menuItems,
  categoryLabels,
  type MenuCategory,
} from "@/app/data/menu";
import Reveal from "./Reveal";

const categories: MenuCategory[] = ["cut", "color", "perm", "treatment"];

// 各カテゴリの英語表記（雑誌的装飾のため）
const categoryEn: Record<MenuCategory, string> = {
  cut: "Cut",
  color: "Colour",
  perm: "Perm",
  treatment: "Spa & Care",
};

// 各カテゴリの一言説明（世界観を補強する短いコピー）
const categoryTagline: Record<MenuCategory, string> = {
  cut: "毛流れを読み、顔立ちを活かす一本ずつの設計。",
  color: "髪と肌に寄り添う、オーガニック由来の色彩。",
  perm: "熱と薬剤の適量を見極め、素直に揺れる質感へ。",
  treatment: "疲れた頭皮をほどく、ゆっくりした時間。",
};

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("cut");

  const filteredMenus = menuItems.filter(
    (item) => item.category === activeCategory
  );

  return (
    <section id="menu" className="relative py-28 md:py-40 px-6 md:px-10 bg-[var(--paper)]">
      <div className="max-w-[80rem] mx-auto">
        {/* セクションヘッダー: 左肩の番号＋右側の説明 */}
        <Reveal as="header" className="grid md:grid-cols-12 gap-6 md:gap-10 mb-16 md:mb-24 items-end border-b border-[var(--ink-soft)]/25 pb-8 md:pb-12">
          <div className="md:col-span-7">
            <div className="flex items-baseline gap-6 mb-4">
              <span className="editorial-number text-5xl md:text-6xl leading-none">01</span>
              <div className="h-px flex-1 bg-[var(--ink-soft)]/40" />
              <span className="eyebrow">— Menu</span>
            </div>
            <h2 className="display-serif text-4xl md:text-6xl leading-[1.05]">
              The <span className="display-serif-italic text-[var(--brass)]">Services</span>
            </h2>
          </div>
          <div className="md:col-span-5 md:pb-2">
            <p className="text-[0.9rem] leading-[1.9] text-[var(--ink-soft)] font-jp">
              髪の個性を読み解き、一人ひとりに合わせた時間を設計します。<br />
              下記はメニューの一例です。ご来店時のカウンセリングで、最適なコースをご提案します。
            </p>
          </div>
        </Reveal>

        {/* カテゴリタブ: 下線だけの控えめなタブ */}
        <Reveal delay={100} className="flex flex-wrap gap-x-8 md:gap-x-12 gap-y-4 mb-14 md:mb-20">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`group relative py-2 transition-colors duration-300 ${
                  active ? "text-[var(--ink)]" : "text-[var(--ink-faint)] hover:text-[var(--ink-soft)]"
                }`}
              >
                <span className="flex items-baseline gap-3">
                  <span className="text-[10px] tracking-[0.3em]">
                    0{categories.indexOf(cat) + 1}
                  </span>
                  <span className="text-sm md:text-base tracking-[0.2em] uppercase font-medium">
                    {categoryEn[cat]}
                  </span>
                  <span className="display-jp text-xs text-[var(--ink-faint)]">
                    {categoryLabels[cat]}
                  </span>
                </span>
                {/* アクティブ時のアンダーライン（アニメーション付き） */}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[var(--ink)] transition-transform duration-500 origin-left ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </Reveal>

        {/* カテゴリ説明文 */}
        <Reveal delay={200} className="mb-12 md:mb-16">
          <p className="display-jp text-lg md:text-2xl text-[var(--ink-soft)] max-w-3xl leading-[1.8]">
            {categoryTagline[activeCategory]}
          </p>
        </Reveal>

        {/* メニューリスト: ドットリーダー付きの雑誌スタイル */}
        <Reveal delay={300} className="space-y-1">
          {filteredMenus.map((item, i) => (
            <article
              key={item.id}
              className="group flex items-baseline py-6 md:py-7 border-b border-[var(--bone)] hover:bg-[var(--cream)]/50 px-2 -mx-2 transition-colors duration-500"
              style={{ transitionDelay: `${i * 30}ms` }}
            >
              {/* 番号 */}
              <span className="hidden sm:inline-block eyebrow w-10 text-[var(--ink-faint)]">
                0{i + 1}
              </span>

              {/* メニュー名 */}
              <div className="flex-1 flex items-baseline">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-x-4 gap-y-1">
                  <h3 className="display-serif text-xl md:text-2xl text-[var(--ink)] group-hover:text-[var(--brass)] transition-colors duration-500">
                    {item.name}
                  </h3>
                  <span className="text-[0.72rem] tracking-[0.25em] uppercase text-[var(--ink-faint)]">
                    {item.duration}
                  </span>
                </div>

                {/* ドットリーダー（中間を点線で埋める） */}
                <span className="dotted-leader hidden md:block" />
              </div>

              {/* 価格 */}
              <div className="flex items-baseline gap-1 ml-4">
                <span className="price-serif text-xl md:text-2xl text-[var(--ink)]">
                  ¥{item.price.toLocaleString()}
                </span>
              </div>
            </article>
          ))}
        </Reveal>

        {/* 注記 */}
        <Reveal delay={400} className="mt-16 flex flex-col md:flex-row gap-6 md:gap-12 items-start border-t border-[var(--ink-soft)]/25 pt-8">
          <p className="eyebrow md:w-32 shrink-0">Note</p>
          <p className="text-sm text-[var(--ink-soft)] leading-[1.9] font-jp max-w-2xl">
            料金はすべて税込表示です。ロング料金、指名料はカウンセリング時にご案内します。
            組み合わせによるセット割引もご用意しております。
          </p>
        </Reveal>
      </div>
    </section>
  );
}
