"use client";

// 予約フォーム: 箱枠を廃して「下線のみ」のエディトリアル仕様
// 既存のロジック（バリデーション・Server Action）はそのまま流用
import { useState, useTransition } from "react";
import { createReservation } from "@/app/actions/reservation";
import {
  validateReservation,
  type ReservationInput,
  type ReservationErrors,
} from "@/app/lib/validation";
import { menuItems, categoryLabels, type MenuCategory } from "@/app/data/menu";
import Reveal from "./Reveal";

const categories: MenuCategory[] = ["cut", "color", "perm", "treatment"];

export default function ReservationSection() {
  // フォーム状態（ロジックは既存のまま）
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [desiredDate, setDesiredDate] = useState("");
  const [selectedMenus, setSelectedMenus] = useState<string[]>([]);
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [resultMessage, setResultMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleMenuToggle(menuName: string) {
    setSelectedMenus((prev) =>
      prev.includes(menuName)
        ? prev.filter((m) => m !== menuName)
        : [...prev, menuName]
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setResultMessage("");

    const input: ReservationInput = {
      name,
      email,
      phone,
      desiredDate,
      menus: selectedMenus,
    };

    const clientErrors = validateReservation(input);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }
    setErrors({});

    startTransition(async () => {
      const result = await createReservation(input);
      if (result.success) {
        setIsSuccess(true);
        setResultMessage("ご予約を受け付けました。担当者より折り返しご連絡いたします。");
        setName("");
        setEmail("");
        setPhone("");
        setDesiredDate("");
        setSelectedMenus([]);
      } else if ("fieldErrors" in result) {
        setErrors(result.fieldErrors);
      } else {
        setIsSuccess(false);
        setResultMessage(result.error);
      }
    });
  }

  return (
    <section id="reservation" className="relative py-28 md:py-40 px-6 md:px-10 bg-[var(--paper)]">
      <div className="max-w-[80rem] mx-auto">
        {/* セクションヘッダー */}
        <Reveal as="header" className="grid md:grid-cols-12 gap-6 md:gap-10 mb-16 md:mb-24 items-end border-b border-[var(--ink-soft)]/25 pb-8 md:pb-12">
          <div className="md:col-span-7">
            <div className="flex items-baseline gap-6 mb-4">
              <span className="editorial-number text-5xl md:text-6xl leading-none">03</span>
              <div className="h-px flex-1 bg-[var(--ink-soft)]/40" />
              <span className="eyebrow">— Reservation</span>
            </div>
            <h2 className="display-serif text-4xl md:text-6xl leading-[1.05]">
              Book your <span className="display-serif-italic text-[var(--brass)]">session.</span>
            </h2>
          </div>
          <div className="md:col-span-5 md:pb-2">
            <p className="text-[0.9rem] leading-[1.9] text-[var(--ink-soft)] font-jp">
              ご希望の日時・メニューを選んで送信してください。<br />
              予約確定のご連絡は、営業時間内にメールまたはお電話で差し上げます。
            </p>
          </div>
        </Reveal>

        {/* メッセージ表示 */}
        {resultMessage && (
          <div
            className={`mb-10 p-5 text-sm text-center border ${
              isSuccess
                ? "bg-[var(--cream)] border-[var(--brass)] text-[var(--ink)]"
                : "bg-[var(--paper)] border-red-800/40 text-red-900"
            }`}
          >
            <p className="display-serif-italic text-lg mb-1">
              {isSuccess ? "Thank you." : "Please try again."}
            </p>
            <p className="font-jp">{resultMessage}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* 左: 個人情報入力 */}
          <Reveal className="lg:col-span-5 space-y-10">
            <div>
              <p className="eyebrow mb-6 text-[var(--brass)]">01 — Your Details</p>

              {/* 名前 */}
              <div className="mb-8">
                <label htmlFor="name" className="flex items-baseline justify-between mb-2">
                  <span className="text-[0.78rem] tracking-[0.25em] uppercase font-medium">Name</span>
                  <span className="display-jp text-[0.7rem] text-[var(--ink-faint)]">お名前</span>
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="line-input"
                  placeholder="山田 太郎"
                />
                {errors.name && (
                  <p className="text-red-800 text-xs mt-2 font-jp">{errors.name}</p>
                )}
              </div>

              {/* メール */}
              <div className="mb-8">
                <label htmlFor="email" className="flex items-baseline justify-between mb-2">
                  <span className="text-[0.78rem] tracking-[0.25em] uppercase font-medium">Email</span>
                  <span className="display-jp text-[0.7rem] text-[var(--ink-faint)]">メール</span>
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="line-input"
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p className="text-red-800 text-xs mt-2 font-jp">{errors.email}</p>
                )}
              </div>

              {/* 電話 */}
              <div className="mb-8">
                <label htmlFor="phone" className="flex items-baseline justify-between mb-2">
                  <span className="text-[0.78rem] tracking-[0.25em] uppercase font-medium">Phone</span>
                  <span className="display-jp text-[0.7rem] text-[var(--ink-faint)]">電話番号</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="line-input"
                  placeholder="090-1234-5678"
                />
                {errors.phone && (
                  <p className="text-red-800 text-xs mt-2 font-jp">{errors.phone}</p>
                )}
              </div>

              {/* 日時 */}
              <div>
                <label htmlFor="desiredDate" className="flex items-baseline justify-between mb-2">
                  <span className="text-[0.78rem] tracking-[0.25em] uppercase font-medium">
                    Preferred Date
                  </span>
                  <span className="display-jp text-[0.7rem] text-[var(--ink-faint)]">希望日時</span>
                </label>
                <input
                  id="desiredDate"
                  type="datetime-local"
                  value={desiredDate}
                  onChange={(e) => setDesiredDate(e.target.value)}
                  className="line-input"
                />
                {errors.desiredDate && (
                  <p className="text-red-800 text-xs mt-2 font-jp">{errors.desiredDate}</p>
                )}
              </div>
            </div>
          </Reveal>

          {/* 右: メニュー選択 */}
          <Reveal delay={200} className="lg:col-span-7">
            <p className="eyebrow mb-6 text-[var(--brass)]">02 — Select Services</p>

            {errors.menus && (
              <p className="text-red-800 text-xs mb-4 font-jp">{errors.menus}</p>
            )}

            <div className="space-y-8">
              {categories.map((cat) => (
                <div key={cat} className="border-t border-[var(--ink-soft)]/20 pt-5">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="text-[10px] tracking-[0.3em] text-[var(--ink-faint)]">
                      0{categories.indexOf(cat) + 1}
                    </span>
                    <span className="text-[0.78rem] tracking-[0.22em] uppercase font-medium">
                      {cat === "cut" ? "Cut" : cat === "color" ? "Colour" : cat === "perm" ? "Perm" : "Spa"}
                    </span>
                    <span className="display-jp text-xs text-[var(--ink-faint)]">
                      {categoryLabels[cat]}
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                    {menuItems
                      .filter((item) => item.category === cat)
                      .map((item) => {
                        const checked = selectedMenus.includes(item.name);
                        return (
                          <label
                            key={item.id}
                            className={`group flex items-center gap-3 py-2.5 cursor-pointer transition-colors ${
                              checked ? "text-[var(--ink)]" : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => handleMenuToggle(item.name)}
                              className="salon-check"
                            />
                            <span className="flex-1 display-serif text-[1.05rem]">
                              {item.name}
                            </span>
                            <span className="price-serif text-[0.9rem] text-[var(--ink-faint)]">
                              ¥{item.price.toLocaleString()}
                            </span>
                          </label>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>

            {/* 送信ボタン */}
            <div className="mt-12 pt-8 border-t border-[var(--ink-soft)]/20">
              <button
                type="submit"
                disabled={isPending}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[var(--ink)] text-[var(--paper)] px-12 py-5 text-[0.78rem] tracking-[0.3em] uppercase hover:bg-[var(--brass)] transition-colors duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPending ? "Sending..." : "Submit Reservation"}
                <span className="transition-transform duration-500 group-hover:translate-x-1">
                  →
                </span>
              </button>
              <p className="mt-5 text-xs text-[var(--ink-faint)] font-jp">
                送信後、24時間以内に担当者よりご連絡いたします。
              </p>
            </div>
          </Reveal>
        </form>
      </div>
    </section>
  );
}
