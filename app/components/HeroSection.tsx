// ヒーロー: 大型セリフ体 × 縦型装飾 × 雑誌的な情報整理
// 画像素材は使わずに、タイポグラフィだけで世界観を立ち上げる構成
// 理由: 仮店舗なので写真ハードコードを避け、文字組みで格を作る

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[var(--paper)]">
      {/* 背景の温度感を演出する大きな光の円（右上） */}
      <div
        aria-hidden
        className="absolute -top-40 -right-40 w-[48rem] h-[48rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, rgba(184,132,110,0.28), rgba(184,132,110,0.0) 60%)",
        }}
      />
      {/* 左下にも淡いブラスの光を配置して対角構図に */}
      <div
        aria-hidden
        className="absolute -bottom-60 -left-40 w-[40rem] h-[40rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, rgba(143,107,58,0.18), rgba(143,107,58,0.0) 60%)",
        }}
      />

      <div className="relative z-10 max-w-[92rem] mx-auto px-6 md:px-10 pt-32 md:pt-40 pb-20 min-h-screen flex flex-col">
        {/* トップキャプション: est. 2012 と住所 */}
        <div className="flex items-center justify-between mb-12 md:mb-20 hero-rise" style={{ animationDelay: "100ms" }}>
          <div className="flex items-center gap-4">
            <span className="eyebrow">Est. 2012</span>
            <span className="hidden md:block w-12 h-px bg-[var(--ink-soft)]" />
            <span className="hidden md:inline eyebrow">Aoyama · Tokyo</span>
          </div>
          <span className="hidden md:inline eyebrow">No. 12 / Spring — Summer</span>
        </div>

        {/* メインタイトル: 大型セリフ＋イタリック重ね */}
        <div className="flex-1 flex items-center">
          <div className="w-full grid grid-cols-12 items-center gap-4">
            {/* 左側: 縦書き装飾ラベル（デスクトップのみ） */}
            <div className="hidden lg:flex col-span-1 flex-col items-start gap-6">
              <span className="vertical-text eyebrow text-[var(--ink-faint)]">
                Hair · Colour · Spa
              </span>
              <span className="block w-px h-24 bg-[var(--ink-soft)]" />
            </div>

            {/* 中央: メインタイトル */}
            <div className="col-span-12 lg:col-span-8">
              <h1 className="hero-rise" style={{ animationDelay: "200ms" }}>
                <span className="block display-serif text-[18vw] md:text-[13vw] lg:text-[11rem] xl:text-[13rem] leading-[0.9] text-[var(--ink)]">
                  Maison
                </span>
                <span
                  className="block display-serif-italic text-[18vw] md:text-[13vw] lg:text-[11rem] xl:text-[13rem] leading-[0.85] text-[var(--brass)] -mt-2 md:-mt-4 ml-[15%] md:ml-[22%]"
                  style={{ fontVariationSettings: "'opsz' 144" }}
                >
                  Lumière
                </span>
              </h1>

              {/* 日本語タグライン */}
              <div
                className="mt-10 md:mt-14 flex items-center gap-6 hero-rise"
                style={{ animationDelay: "450ms" }}
              >
                <span className="block w-16 md:w-24 h-px bg-[var(--ink)] hero-line" style={{ animationDelay: "700ms" }} />
                <p className="display-jp text-[var(--ink-soft)] text-sm md:text-base">
                  髪に、光と静けさを。
                </p>
              </div>

              {/* CTA行 */}
              <div
                className="mt-10 md:mt-14 flex flex-col sm:flex-row gap-4 sm:gap-6 sm:items-center hero-rise"
                style={{ animationDelay: "600ms" }}
              >
                <a
                  href="#reservation"
                  className="group inline-flex items-center justify-center gap-3 bg-[var(--ink)] text-[var(--paper)] px-8 py-4 text-[0.78rem] tracking-[0.3em] uppercase hover:bg-[var(--brass)] transition-colors duration-500"
                >
                  Book a Session
                  <span className="transition-transform duration-500 group-hover:translate-x-1">
                    →
                  </span>
                </a>
                <a
                  href="#menu"
                  className="link-underline inline-block text-[0.78rem] tracking-[0.3em] uppercase text-[var(--ink)] font-medium"
                >
                  View Menu
                </a>
              </div>
            </div>

            {/* 右側: 小さなメタデータブロック */}
            <div className="hidden lg:block col-span-3">
              <div className="hero-rise" style={{ animationDelay: "750ms" }}>
                <p className="eyebrow mb-3">A note from</p>
                <p className="display-serif-italic text-[var(--ink)] text-xl mb-6">
                  Director, N. Sato
                </p>
                <p className="text-[0.82rem] leading-[1.9] text-[var(--ink-soft)] font-jp">
                  髪の一本一本に、<br />
                  静かな光が宿るような。<br />
                  あなたの時間に、<br />
                  ひと刻みの余白を。
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* フッターのサービスラベル */}
        <div
          className="mt-12 md:mt-20 pt-6 md:pt-8 border-t border-[var(--ink-soft)]/30 hero-rise"
          style={{ animationDelay: "900ms" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-x-10 gap-y-3">
              <span className="flex items-baseline gap-2">
                <span className="text-[10px] tracking-[0.3em] text-[var(--brass)]">01</span>
                <span className="text-[0.72rem] tracking-[0.28em] uppercase">Signature Cut</span>
              </span>
              <span className="flex items-baseline gap-2">
                <span className="text-[10px] tracking-[0.3em] text-[var(--brass)]">02</span>
                <span className="text-[0.72rem] tracking-[0.28em] uppercase">Botanical Colour</span>
              </span>
              <span className="flex items-baseline gap-2">
                <span className="text-[10px] tracking-[0.3em] text-[var(--brass)]">03</span>
                <span className="text-[0.72rem] tracking-[0.28em] uppercase">Head Spa</span>
              </span>
            </div>
            {/* スクロールインジケータ */}
            <div className="hidden md:flex items-center gap-3 text-[var(--ink-faint)]">
              <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
              <span className="block w-8 h-px bg-[var(--ink-faint)] animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
