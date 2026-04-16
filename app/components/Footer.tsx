// フッター: 深いエスプレッソ背景に、セリフロゴとマルチカラム構成
// LPの終わりを「本の見開き裏表紙」のように印象づける

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[var(--ink)] text-[var(--paper)] overflow-hidden">
      {/* 上部の大きなロゴ装飾 */}
      <div className="max-w-[92rem] mx-auto px-6 md:px-10 pt-20 md:pt-28 pb-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* 左: 大きなセリフロゴ＋タグライン */}
          <div className="lg:col-span-6">
            <p className="eyebrow text-[var(--brass-light)] mb-6">— Maison Lumière</p>
            <h3 className="display-serif text-6xl md:text-8xl leading-[0.95]">
              Until <span className="display-serif-italic text-[var(--brass-light)]">we meet.</span>
            </h3>
            <p className="mt-8 max-w-md text-sm leading-[1.9] text-[var(--paper)]/70 font-jp">
              髪を通じて、日々のリズムに小さな余白を生む場所でありたい。<br />
              いつでも、ふらりとお立ち寄りください。
            </p>
          </div>

          {/* 右: 各種情報の多段組 */}
          <div className="lg:col-span-6 grid grid-cols-2 md:grid-cols-3 gap-10">
            <div>
              <p className="eyebrow text-[var(--brass-light)] mb-4">Contact</p>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="tel:03-1234-5678" className="link-underline">
                    03 · 1234 · 5678
                  </a>
                </li>
                <li>
                  <a href="mailto:info@maison-lumiere.example.com" className="link-underline break-all">
                    info@maison<br />-lumiere.com
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="eyebrow text-[var(--brass-light)] mb-4">Visit</p>
              <p className="text-sm leading-[1.8] text-[var(--paper)]/80 font-jp">
                東京都渋谷区<br />
                神宮前1-2-3<br />
                Maison Building 2F
              </p>
            </div>

            <div>
              <p className="eyebrow text-[var(--brass-light)] mb-4">Social</p>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="link-underline">Instagram</a></li>
                <li><a href="#" className="link-underline">Note</a></li>
                <li><a href="#" className="link-underline">Journal</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* 巨大ロゴ（底辺を飾るアート要素） */}
        <div className="mt-16 md:mt-24 pt-10 border-t border-[var(--paper)]/15 overflow-hidden">
          <p
            aria-hidden
            className="display-serif-italic text-[18vw] leading-[0.85] text-[var(--paper)]/10 select-none whitespace-nowrap"
          >
            Maison Lumière
          </p>
        </div>

        {/* 最下段メタ情報 */}
        <div className="mt-6 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between text-xs tracking-[0.2em] uppercase text-[var(--paper)]/50">
          <p>© {year} Maison Lumière · All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="link-underline">Privacy</a>
            <a href="#" className="link-underline">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
