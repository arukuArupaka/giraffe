import { AppNotification } from "./types";

// ---------------------------------------------------------------------------
// モックデータ
// 将来的に Supabase の notifications テーブルのレコードに置き換える
// ---------------------------------------------------------------------------
export const mockNotifications: AppNotification[] = [
  // ── 課題締切通知 ──────────────────────────────────────────────
  {
    id: "notif-001",
    title: "課題の締切が近づいています",
    message:
      "「データベース設計レポート」の提出期限まで残り1日です。忘れずに提出してください。",
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5分前
    isRead: false,
    type: "deadline",
  },
  {
    id: "notif-002",
    title: "明日が締切です",
    message:
      "「アルゴリズム課題」の提出期限は明日です。早めに確認しておきましょう。",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2時間前
    isRead: false,
    type: "deadline",
  },
  {
    id: "notif-003",
    title: "課題の締切が過ぎています",
    message:
      "「線形代数レポート」の提出期限が1日超過しています。教員に確認してください。",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(), // 26時間前
    isRead: false,
    type: "deadline",
  },
  // ── リマインド通知 ────────────────────────────────────────────
  {
    id: "notif-004",
    title: "今週の課題リマインド",
    message: "今週締切の課題が3件あります。計画的に取り組みましょう！",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2日前
    isRead: true,
    type: "reminder",
  },
  {
    id: "notif-005",
    title: "提出し忘れはありませんか？",
    message: "未提出の課題が2件残っています。確認してみてください。",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(), // 5日前
    isRead: true,
    type: "reminder",
  },
  // ── システム通知 ──────────────────────────────────────────────
  {
    id: "notif-006",
    title: "ようこそ！しめきりんへ",
    message:
      "アプリの登録が完了しました。課題を登録して、友達と一緒に頑張りましょう！",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(), // 30日前
    isRead: true,
    type: "system",
  },
];

// ---------------------------------------------------------------------------
// 通知取得関数
//
// 現在はモックデータを返す。
// 将来的には以下のように Supabase クエリに置き換える:
//
//   import { supabase } from "@/src/lib/supabase";
//
//   export const getNotifications = async (
//     userId: string
//   ): Promise<AppNotification[]> => {
//     const { data, error } = await supabase
//       .from("notifications")
//       .select("*")
//       .eq("user_id", userId)
//       .order("created_at", { ascending: false });
//
//     if (error) throw error;
//     return data ?? [];
//   };
// ---------------------------------------------------------------------------
export const getNotifications = async (): Promise<AppNotification[]> => {
  // TODO: 引数に userId: string を追加し、Supabase クエリに置き換える
  return Promise.resolve(mockNotifications);
};

// ---------------------------------------------------------------------------
// 既読更新関数 (将来の Supabase 対応用のスタブ)
//
// 将来的には:
//   await supabase
//     .from("notifications")
//     .update({ is_read: true })
//     .eq("id", notificationId);
// ---------------------------------------------------------------------------
export const markNotificationAsRead = async (
  notificationId: string,
  notifications: AppNotification[],
): Promise<AppNotification[]> => {
  // TODO: Supabase の UPDATE クエリに置き換える
  return notifications.map((n) =>
    n.id === notificationId ? { ...n, isRead: true } : n,
  );
};

export const markAllNotificationsAsRead = async (
  notifications: AppNotification[],
): Promise<AppNotification[]> => {
  // TODO: Supabase の一括 UPDATE クエリに置き換える
  return notifications.map((n) => ({ ...n, isRead: true }));
};
