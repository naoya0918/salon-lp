"use client";

// フォーム状態管理に useState、送信中の状態管理に useTransition を使うため Client Component
import { useState, useTransition } from "react";
import { createReservation } from "@/app/actions/reservation";
import {
  validateReservation,
  type ReservationInput,
  type ReservationErrors,
} from "@/app/lib/validation";
import { menuItems, categoryLabels, type MenuCategory } from "@/app/data/menu";

// カテゴリ順（表示用）
const categories: MenuCategory[] = ["cut", "color", "perm", "treatment"];

// 予約フォームセクション
export default function ReservationSection() {
  // フォーム入力値の状態
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [desiredDate, setDesiredDate] = useState("");
  const [selectedMenus, setSelectedMenus] = useState<string[]>([]);

  // バリデーションエラー表示用
  const [errors, setErrors] = useState<ReservationErrors>({});

  // 送信結果メッセージ
  const [resultMessage, setResultMessage] = useState("");
  // 送信成功かどうか（メッセージの色分けに使用）
  const [isSuccess, setIsSuccess] = useState(false);

  // useTransition: Server Action実行中のpending状態を管理
  // isPending が true の間、送信ボタンを無効化して二重送信を防ぐ
  const [isPending, startTransition] = useTransition();

  // チェックボックスの切り替え処理
  function handleMenuToggle(menuName: string) {
    setSelectedMenus((prev) =>
      prev.includes(menuName)
        ? prev.filter((m) => m !== menuName)
        : [...prev, menuName]
    );
  }

  // フォーム送信処理
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setResultMessage("");

    // 1. 入力値を組み立て
    const input: ReservationInput = {
      name,
      email,
      phone,
      desiredDate,
      menus: selectedMenus,
    };

    // 2. クライアント側バリデーション
    const clientErrors = validateReservation(input);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }
    setErrors({});

    // 3. Server Action呼び出し（useTransitionで非同期処理をラップ）
    startTransition(async () => {
      const result = await createReservation(input);

      if (result.success) {
        setIsSuccess(true);
        setResultMessage("ご予約を受け付けました。ありがとうございます。");
        // フォームをリセット
        setName("");
        setEmail("");
        setPhone("");
        setDesiredDate("");
        setSelectedMenus([]);
      } else if ("fieldErrors" in result) {
        // サーバー側バリデーションエラー
        setErrors(result.fieldErrors);
      } else {
        // システムエラー
        setIsSuccess(false);
        setResultMessage(result.error);
      }
    });
  }

  return (
    <section id="reservation" className="py-20 px-4">
      <div className="max-w-xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-10">ご予約</h2>

        {/* 送信結果メッセージ */}
        {resultMessage && (
          <div
            className={`mb-6 p-4 rounded-lg text-center text-sm ${
              isSuccess
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {resultMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* お名前 */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1">
              お名前
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="山田 太郎"
            />
            {errors.name && (
              <p className="text-red-600 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          {/* メールアドレス */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              メールアドレス
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="example@email.com"
            />
            {errors.email && (
              <p className="text-red-600 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* 電話番号 */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium mb-1">
              電話番号
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="090-1234-5678"
            />
            {errors.phone && (
              <p className="text-red-600 text-xs mt-1">{errors.phone}</p>
            )}
          </div>

          {/* 希望日時 */}
          <div>
            <label
              htmlFor="desiredDate"
              className="block text-sm font-medium mb-1"
            >
              ご希望日時
            </label>
            {/* datetime-local: ブラウザ標準の日時ピッカーを使用 */}
            <input
              id="desiredDate"
              type="datetime-local"
              value={desiredDate}
              onChange={(e) => setDesiredDate(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
            {errors.desiredDate && (
              <p className="text-red-600 text-xs mt-1">{errors.desiredDate}</p>
            )}
          </div>

          {/* メニュー選択（チェックボックス） */}
          <div>
            <p className="text-sm font-medium mb-2">
              メニュー（複数選択可）
            </p>
            {errors.menus && (
              <p className="text-red-600 text-xs mb-2">{errors.menus}</p>
            )}
            <div className="space-y-4">
              {categories.map((cat) => (
                <div key={cat}>
                  <p className="text-xs font-medium text-gray-500 mb-1">
                    {categoryLabels[cat]}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {menuItems
                      .filter((item) => item.category === cat)
                      .map((item) => (
                        <label
                          key={item.id}
                          className={`flex items-center gap-2 border rounded-lg px-3 py-2 text-sm cursor-pointer transition-colors ${
                            selectedMenus.includes(item.name)
                              ? "border-black bg-gray-50"
                              : "hover:bg-gray-50"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={selectedMenus.includes(item.name)}
                            onChange={() => handleMenuToggle(item.name)}
                            className="accent-black"
                          />
                          {item.name}
                        </label>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 送信ボタン */}
          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-black text-white py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? "送信中..." : "予約を送信する"}
          </button>
        </form>
      </div>
    </section>
  );
}
