export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  type: 'text' | 'assignment_notification' | 'reminder';
  assignmentId?: string; // 課題関連のメッセージの場合
  isRead: boolean;
  createdAt: Date;
}

export interface ChatRoom {
  id: string;
  participants: string[]; // ユーザーIDの配列
  lastMessage?: Message;
  unreadCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'assignment_deadline' | 'friend_request' | 'level_up' | 'achievement';
  isRead: boolean;
  data?: any; // 追加データ
  createdAt: Date;
}

