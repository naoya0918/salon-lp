// Server Component（状態を持たない表示のみのセクション）
// ヒーロー画像 + キャッチコピー + 予約への CTA ボタン

export default function HeroSection() {
  return (
    <section className="relative flex items-center justify-center min-h-screen bg-gray-200">
      {/* 背景画像の代わりにグラデーション背景（画像は後で差し替え可能） */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-100 to-gray-300" />

      {/* コンテンツ */}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-wide mb-4">
          Hair Salon
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          あなたの「なりたい」を叶える場所
        </p>
        {/* CTAボタン: #reservation へスムーススクロール */}
        <a
          href="#reservation"
          className="inline-block bg-black text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          予約する
        </a>
      </div>
    </section>
  );
}
