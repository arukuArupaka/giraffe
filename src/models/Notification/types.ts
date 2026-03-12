/**
 * 通知モデルの型定義
 *
 * 将来的な Supabase テーブル設計:
 *   Table: notifications
 *   Columns:
 *     id          uuid        PRIMARY KEY DEFAULT gen_random_uuid()
 *     user_id     uuid        REFERENCES users(id)
 *     title       text        NOT NULL
 *     message     text        NOT NULL
 *     type        text        CHECK (type IN ('deadline', 'reminder', 'system'))
 *     is_read     boolean     DEFAULT false
 *     created_at  timestamptz DEFAULT now()
 */

export type NotificationType = "deadline" | "reminder" | "system";

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  /** ISO 8601 形式の日時文字列 例: "2026-03-11T10:30:00Z" */
  createdAt: string;
  isRead: boolean;
  type: NotificationType;
}
