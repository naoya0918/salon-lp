// メニュー1件の型定義
// category はリテラル型で制限し、想定外のカテゴリが混入するのを防ぐ
export type MenuCategory = "cut" | "color" | "perm" | "treatment";

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  duration: string; // 施術時間の目安（例: "60分"）
  category: MenuCategory;
};

// カテゴリの日本語ラベル（タブ表示用）
export const categoryLabels: Record<MenuCategory, string> = {
  cut: "カット",
  color: "カラー",
  perm: "パーマ",
  treatment: "トリートメント",
};

// 全メニューデータ（ハードコード）
// 頻繁に変更しないためDB管理ではなくコード内で管理する
export const menuItems: MenuItem[] = [
  // カット
  { id: "cut-1", name: "カット", price: 4400, duration: "60分", category: "cut" },
  { id: "cut-2", name: "前髪カット", price: 1100, duration: "15分", category: "cut" },
  { id: "cut-3", name: "メンズカット", price: 3850, duration: "45分", category: "cut" },
  { id: "cut-4", name: "キッズカット（小学生以下）", price: 2200, duration: "30分", category: "cut" },
  // カラー
  { id: "color-1", name: "フルカラー", price: 7700, duration: "90分", category: "color" },
  { id: "color-2", name: "リタッチカラー", price: 5500, duration: "60分", category: "color" },
  { id: "color-3", name: "ハイライト", price: 8800, duration: "120分", category: "color" },
  // パーマ
  { id: "perm-1", name: "デジタルパーマ", price: 9900, duration: "120分", category: "perm" },
  { id: "perm-2", name: "コスメパーマ", price: 7700, duration: "90分", category: "perm" },
  { id: "perm-3", name: "ポイントパーマ", price: 5500, duration: "60分", category: "perm" },
  // トリートメント
  { id: "treatment-1", name: "集中補修トリートメント", price: 3300, duration: "30分", category: "treatment" },
  { id: "treatment-2", name: "ヘッドスパ", price: 4400, duration: "40分", category: "treatment" },
  { id: "treatment-3", name: "髪質改善トリートメント", price: 6600, duration: "60分", category: "treatment" },
];
