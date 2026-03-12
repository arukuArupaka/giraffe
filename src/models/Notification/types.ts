export type NotificationType = "deadline" | "reminder" | "system";

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  isRead: boolean;
  type: NotificationType;
}
