import { Message, ChatRoom, Notification } from './types';

export class MessageModel {
  static createMessage(data: Partial<Message>): Message {
    return {
      id: data.id || '',
      senderId: data.senderId || '',
      receiverId: data.receiverId || '',
      content: data.content || '',
      type: data.type || 'text',
      assignmentId: data.assignmentId,
      isRead: data.isRead || false,
      createdAt: data.createdAt || new Date(),
    };
  }

  static createChatRoom(data: Partial<ChatRoom>): ChatRoom {
    return {
      id: data.id || '',
      participants: data.participants || [],
      lastMessage: data.lastMessage,
      unreadCount: data.unreadCount || 0,
      createdAt: data.createdAt || new Date(),
      updatedAt: data.updatedAt || new Date(),
    };
  }

  static createNotification(data: Partial<Notification>): Notification {
    return {
      id: data.id || '',
      userId: data.userId || '',
      title: data.title || '',
      message: data.message || '',
      type: data.type || 'assignment_deadline',
      isRead: data.isRead || false,
      data: data.data,
      createdAt: data.createdAt || new Date(),
    };
  }

  static generateAssignmentReminderMessage(assignmentTitle: string, friendName: string): string {
    const messages = [
      `${friendName}は${assignmentTitle}を提出済み...置いてかれるぞ!!`,
      `${friendName}が${assignmentTitle}を提出したよ！君も頑張れ！`,
      `${assignmentTitle}の締切が近いよ！${friendName}はもう提出済みだ！`,
      `${friendName}に負けるな！${assignmentTitle}を提出しよう！`,
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }
}

