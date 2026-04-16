// アクセス: 左に店舗情報（罫線で区切る雑誌風テーブル）、右に地図
// 背景をクリーム色に変えてセクションの切れ目をつくる
import Reveal from "./Reveal";

// 情報項目の配列（表示順と内容を1箇所で管理）
const shopInfo = [
  { label: "Address", jp: "住所", value: "〒150-0001\n東京都渋谷区神宮前1-2-3 Maison Building 2F" },
  { label: "Hours", jp: "営業時間", value: "10:00 — 20:00\n(Last booking 19:00)" },
  { label: "Closed", jp: "定休日", value: "毎週火曜日\n第3水曜日" },
  { label: "Tel", jp: "電話番号", value: "03-1234-5678", link: "tel:03-1234-5678" },
  { label: "Access", jp: "最寄駅", value: "表参道駅 A2出口より徒歩3分\n明治神宮前駅より徒歩6分" },
];

export default function AccessSection() {
  return (
    <section id="access" className="relative py-28 md:py-40 px-6 md:px-10 bg-[var(--cream)]">
      <div className="max-w-[80rem] mx-auto">
        {/* セクションヘッダー */}
        <Reveal as="header" className="grid md:grid-cols-12 gap-6 md:gap-10 mb-16 md:mb-24 items-end border-b border-[var(--ink-soft)]/25 pb-8 md:pb-12">
          <div className="md:col-span-7">
            <div className="flex items-baseline gap-6 mb-4">
              <span className="editorial-number text-5xl md:text-6xl leading-none">02</span>
              <div className="h-px flex-1 bg-[var(--ink-soft)]/40" />
              <span className="eyebrow">— Visit</span>
            </div>
            <h2 className="display-serif text-4xl md:text-6xl leading-[1.05]">
              Come <span className="display-serif-italic text-[var(--brass)]">find us.</span>
            </h2>
          </div>
          <div className="md:col-span-5 md:pb-2">
            <p className="text-[0.9rem] leading-[1.9] text-[var(--ink-soft)] font-jp">
              表参道のケヤキ並木に面した静かな2階。<br />
              ゆっくりとした時間が流れる空間で、あなたをお待ちしています。
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* 左: 店舗情報のテーブル */}
          <Reveal className="lg:col-span-5">
            <dl className="divide-y divide-[var(--ink-soft)]/20 border-t border-b border-[var(--ink-soft)]/20">
              {shopInfo.map((info) => (
                <div
                  key={info.label}
                  className="grid grid-cols-3 gap-4 py-5 md:py-6"
                >
                  <dt className="col-span-1">
                    <p className="eyebrow">{info.label}</p>
                    <p className="display-jp text-[0.7rem] text-[var(--ink-faint)] mt-1.5">
                      {info.jp}
                    </p>
                  </dt>
                  <dd className="col-span-2">
                    {info.link ? (
                      <a
                        href={info.link}
                        className="link-underline display-serif text-xl md:text-[1.6rem] text-[var(--ink)]"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-[0.95rem] leading-[1.85] text-[var(--ink)] whitespace-pre-line font-jp">
                        {info.value}
                      </p>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            {/* 予約への小さな誘導 */}
            <div className="mt-10 flex items-center gap-4">
              <span className="block w-8 h-px bg-[var(--ink-soft)]" />
              <a
                href="#reservation"
                className="link-underline text-[0.78rem] tracking-[0.3em] uppercase"
              >
                Reserve your seat
              </a>
            </div>
          </Reveal>

          {/* 右: 地図＋装飾フレーム */}
          <Reveal delay={200} className="lg:col-span-7">
            <div className="relative">
              {/* 右上の装飾タグ: 縦書き */}
              <div className="hidden md:block absolute -top-4 -right-2 z-10">
                <span className="vertical-text eyebrow text-[var(--brass)] bg-[var(--cream)] px-1 py-3">
                  Studio · 2F
                </span>
              </div>

              {/* 地図をフレーミング */}
              <div className="relative border border-[var(--ink-soft)]/30 p-3 md:p-4 bg-[var(--paper)]">
                {/* 上部メタ情報 */}
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="eyebrow text-[var(--ink-faint)]">Fig. 01 — Location</span>
                  <span className="eyebrow text-[var(--ink-faint)]">35.659°N 139.701°E</span>
                </div>

                <div className="aspect-[4/3] w-full">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.7479754683745!2d139.7005713!3d35.6594945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188ca1e72fefcd%3A0x8b36de2d9bc57774!2z5riL6LC36aeF!5e0!3m2!1sja!2sjp!4v1700000000000"
                    className="w-full h-full grayscale contrast-[0.92]"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="店舗所在地の地図"
                  />
                </div>

                {/* 下部メタ情報 */}
                <div className="flex items-center justify-between mt-3 px-1">
                  <span className="eyebrow text-[var(--ink-faint)]">
                    Maison Building · 2F
                  </span>
                  <span className="eyebrow text-[var(--brass)]">
                    Omotesandō · Tokyo
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
