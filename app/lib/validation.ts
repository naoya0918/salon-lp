// 予約フォームの入力値の型
export type ReservationInput = {
  name: string;
  email: string;
  phone: string;
  desiredDate: string; // ISO 8601形式の文字列（inputのdatetime-localから取得）
  menus: string[];     // 選択されたメニュー名の配列
};

// フィールドごとのエラーメッセージの型
// 各キーはReservationInputと同じフィールド名
export type ReservationErrors = Partial<Record<keyof ReservationInput, string>>;

// メール形式の正規表現
// 簡易的なチェック。厳密な検証はサーバー側で実際にメール送信して確認する方が確実
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 電話番号の正規表現（数字とハイフンのみ許可）
const PHONE_REGEX = /^[\d-]+$/;

// 予約フォームのバリデーション関数
// クライアント側とサーバー側の両方で同じ関数を使う（二重防御）
// エラーがなければ空オブジェクトを返す
export function validateReservation(input: ReservationInput): ReservationErrors {
  const errors: ReservationErrors = {};

  // 名前: 必須、50文字以内
  if (!input.name.trim()) {
    errors.name = "お名前を入力してください";
  } else if (input.name.trim().length > 50) {
    errors.name = "お名前は50文字以内で入力してください";
  }

  // メール: 必須、形式チェック
  if (!input.email.trim()) {
    errors.email = "メールアドレスを入力してください";
  } else if (!EMAIL_REGEX.test(input.email.trim())) {
    errors.email = "正しいメールアドレスを入力してください";
  }

  // 電話番号: 必須、数字とハイフンのみ
  if (!input.phone.trim()) {
    errors.phone = "電話番号を入力してください";
  } else if (!PHONE_REGEX.test(input.phone.trim())) {
    errors.phone = "電話番号は数字とハイフンのみで入力してください";
  }

  // 希望日時: 必須、未来の日時であること
  if (!input.desiredDate) {
    errors.desiredDate = "ご希望の日時を選択してください";
  } else if (new Date(input.desiredDate) <= new Date()) {
    errors.desiredDate = "未来の日時を選択してください";
  }

  // メニュー選択: 1つ以上選択必須
  if (input.menus.length === 0) {
    errors.menus = "メニューを1つ以上選択してください";
  }

  return errors;
}
