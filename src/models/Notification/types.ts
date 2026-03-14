// 通知の種別
export type NotificationType = "deadline" | "reminder" | "system";

// アプリ内通知エンティティ
export interface AppNotification {
  id: string;
  title: string;
  message: string;
  createdAt: string; // ISO 8601 文字列
  isRead: boolean;
  type: NotificationType;
}
