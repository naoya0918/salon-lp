// Server Component（表示のみ）
// 問い合わせ先（電話・メール）とコピーライト

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-4">
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <p className="text-white text-lg font-bold">Hair Salon</p>

        {/* 連絡先 */}
        <div className="flex justify-center gap-6 text-sm">
          <a href="tel:03-1234-5678" className="hover:text-white transition-colors">
            TEL: 03-1234-5678
          </a>
          <a href="mailto:info@hair-salon.example.com" className="hover:text-white transition-colors">
            info@hair-salon.example.com
          </a>
        </div>

        {/* コピーライト */}
        <p className="text-xs text-gray-500">
          &copy; 2026 Hair Salon. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
