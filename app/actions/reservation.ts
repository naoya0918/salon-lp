"use server";

// Server Actions は "use server" ディレクティブでサーバー側でのみ実行される
// クライアントから呼び出しても実体はサーバーで動く

import { supabase } from "@/app/lib/supabase";
import {
  validateReservation,
  type ReservationInput,
  type ReservationErrors,
} from "@/app/lib/validation";

// Server Actionの戻り値の型
// 成功: { success: true }
// バリデーションエラー: { success: false, fieldErrors: ... }
// システムエラー: { success: false, error: ... }
type ReservationResult =
  | { success: true }
  | { success: false; error: string }
  | { success: false; fieldErrors: ReservationErrors };

// 予約データをSupabaseにinsertするServer Action
export async function createReservation(
  input: ReservationInput
): Promise<ReservationResult> {
  // 1. サーバー側バリデーション（二重防御）
  //    クライアントと同じ関数を使うのでルールは1箇所だけ
  const fieldErrors = validateReservation(input);
  if (Object.keys(fieldErrors).length > 0) {
    return { success: false, fieldErrors };
  }

  // 2. Supabaseにinsert
  //    input を spread せず各フィールドを明示的に指定する
  //    → 余計なキーが混入してもinsertに渡らない（防御的設計）
  const { error } = await supabase.from("reservations").insert({
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    desired_date: input.desiredDate,
    menus: input.menus,
  });

  if (error) {
    // Supabaseの内部エラー詳細は訪問者に見せず、サーバーログにだけ残す
    console.error("createReservation error:", error);
    return {
      success: false,
      error: "予約の送信に失敗しました。時間をおいて再度お試しください。",
    };
  }

  return { success: true };
}
