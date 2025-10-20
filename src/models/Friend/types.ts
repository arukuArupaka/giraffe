export interface Friend {
  id: string;
  userId: string;
  friendId: string;
  friend: {
    id: string;
    nickname: string;
    avatar?: string;
    level: number;
    title: string;
  };
  status: 'pending' | 'accepted' | 'blocked';
  createdAt: Date;
}

export interface Group {
  id: string;
  name: string;
  description?: string;
  members: string[]; // ユーザーIDの配列
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface GroupMember {
  userId: string;
  nickname: string;
  avatar?: string;
  level: number;
  title: string;
  joinedAt: Date;
}

