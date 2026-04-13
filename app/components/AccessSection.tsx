// Server Component（表示のみ）
// 店舗情報（住所・営業時間・電話番号）+ Googleマップiframe

export default function AccessSection() {
  return (
    <section id="access" className="py-20 px-4 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-10">アクセス</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* 店舗情報 */}
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-500 text-sm">住所</h3>
              <p>〒150-0001 東京都渋谷区神宮前1-2-3</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-500 text-sm">営業時間</h3>
              <p>10:00 〜 20:00</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-500 text-sm">定休日</h3>
              <p>毎週火曜日</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-500 text-sm">電話番号</h3>
              <p>
                <a href="tel:03-1234-5678" className="hover:underline">
                  03-1234-5678
                </a>
              </p>
            </div>
          </div>

          {/* Googleマップ iframe */}
          {/* 架空の住所なので渋谷駅周辺を表示。実在の店舗なら正確な座標に変更する */}
          <div className="aspect-video w-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.7479754683745!2d139.7005713!3d35.6594945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188ca1e72fefcd%3A0x8b36de2d9bc57774!2z5riL6LC36aeF!5e0!3m2!1sja!2sjp!4v1700000000000"
              className="w-full h-full rounded-lg border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="店舗所在地の地図"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
