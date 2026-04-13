"use client";

// カテゴリタブの切り替えに useState を使うため Client Component
import { useState } from "react";
import {
  menuItems,
  categoryLabels,
  type MenuCategory,
} from "@/app/data/menu";

// 全カテゴリのキー一覧（タブ描画用）
const categories: MenuCategory[] = ["cut", "color", "perm", "treatment"];

// メニュー一覧セクション: カテゴリタブで切り替え、料金・施術時間を表示
export default function MenuSection() {
  // 現在選択中のカテゴリ（初期値: カット）
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("cut");

  // 選択中のカテゴリに該当するメニューだけをフィルター
  const filteredMenus = menuItems.filter(
    (item) => item.category === activeCategory
  );

  return (
    <section id="menu" className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-10">メニュー</h2>

        {/* カテゴリタブ */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-black text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </div>

        {/* メニューカード一覧 */}
        <div className="grid gap-4 sm:grid-cols-2">
          {filteredMenus.map((item) => (
            <div
              key={item.id}
              className="border rounded-lg p-4 flex justify-between items-start"
            >
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-500 mt-1">{item.duration}</p>
              </div>
              <p className="text-lg font-bold whitespace-nowrap">
                ¥{item.price.toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
