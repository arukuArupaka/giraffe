/**
 * 通知データサービス
 *
 * 現在はモックデータを返しますが、将来的に Supabase へ移行する場合は
 * getNotifications() 内の実装を以下のように置き換えてください:
 *
 * ```ts
 * import { supabase } from "@/src/lib/supabaseClient";
 *
 * export async function getNotifications(userId: string): Promise<AppNotification[]> {
 *   const { data, error } = await supabase
 *     .from("notifications")
 *     .select("*")
 *     .eq("user_id", userId)
 *     .order("created_at", { ascending: false });
 *
 *   if (error) throw error;
 *   return data ?? [];
 * }
 * ```
 */

import { AppNotification } from "@/src/models/Notification/types";

// ---------------------------------------------------------------------------
// モックデータ (現在日時: 2026-03-11 を基準)
// ---------------------------------------------------------------------------
export const mockNotifications: AppNotification[] = [
  {
    id: "1",
    title: "課題の締切が迫っています！",
    message: "「データベース設計レポート」の締切まで残り1時間です。急いで！",
    createdAt: "2026-03-11T10:03:00Z",
    isRead: false,
    type: "deadline",
  },
  {
    id: "2",
    title: "友達が課題を提出しました",
    message:
      "田中さんが「アルゴリズム課題」を提出しました。まだ提出していませんよ！",
    createdAt: "2026-03-10T09:30:00Z",
    isRead: false,
    type: "reminder",
  },
  {
    id: "3",
    title: "リマインド：明日締切の課題があります",
    message: "「Webアプリケーション開発」の締切は明日 23:59 です。忘れずに！",
    createdAt: "2026-03-09T18:00:00Z",
    isRead: false,
    type: "reminder",
  },
  {
    id: "4",
    title: "友達リクエストが承認されました",
    message:
      "佐藤さんのフレンドリクエストが承認されました。一緒に頑張りましょう！",
    createdAt: "2026-03-07T12:00:00Z",
    isRead: true,
    type: "system",
  },
  {
    id: "5",
    title: "課題の締切が過ぎました",
    message:
      "「線形代数レポート」の締切が過ぎています。早めに対処してください。",
    createdAt: "2026-03-05T00:00:00Z",
    isRead: true,
    type: "deadline",
  },
  {
    id: "6",
    title: "アプリへようこそ！",
    message: "しめきりんへの登録ありがとうございます。課題管理を始めましょう！",
    createdAt: "2025-10-01T09:00:00Z",
    isRead: true,
    type: "system",
  },
];

// ---------------------------------------------------------------------------
// 通知取得関数
// 将来: この関数内を Supabase クエリで置き換えるだけで本番対応可能
// ---------------------------------------------------------------------------
/**
 * 通知一覧を新しい順で返す。
 *
 * @param _userId 現在は未使用。Supabase 移行時にフィルタ条件として使用する。
 */
export async function getNotifications(
  _userId?: string,
): Promise<AppNotification[]> {
  // TODO: Supabase 移行時はここを置き換える
  return [...mockNotifications].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

/**
 * 指定した通知を既読にする（モック版：配列内を更新）。
 *
 * @param id 既読にする通知の ID
 *
 * Supabase 移行時:
 * ```ts
 * await supabase
 *   .from("notifications")
 *   .update({ is_read: true })
 *   .eq("id", id);
 * ```
 */
export async function markNotificationAsRead(id: string): Promise<void> {
  const target = mockNotifications.find((n) => n.id === id);
  if (target) target.isRead = true;
}

/**
 * 全通知を一括既読にする（モック版）。
 *
 * Supabase 移行時:
 * ```ts
 * await supabase
 *   .from("notifications")
 *   .update({ is_read: true })
 *   .eq("user_id", userId);
 * ```
 */
export async function markAllNotificationsAsRead(): Promise<void> {
  mockNotifications.forEach((n) => {
    n.isRead = true;
  });
}
