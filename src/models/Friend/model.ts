import { Friend, Group, GroupMember } from './types';

export class FriendModel {
  static createFriend(data: Partial<Friend>): Friend {
    return {
      id: data.id || '',
      userId: data.userId || '',
      friendId: data.friendId || '',
      friend: data.friend || {
        id: '',
        nickname: '',
        avatar: undefined,
        level: 1,
        title: '初心者',
      },
      status: data.status || 'pending',
      createdAt: data.createdAt || new Date(),
    };
  }

  static createGroup(data: Partial<Group>): Group {
    return {
      id: data.id || '',
      name: data.name || '',
      description: data.description,
      members: data.members || [],
      createdBy: data.createdBy || '',
      createdAt: data.createdAt || new Date(),
      updatedAt: data.updatedAt || new Date(),
    };
  }

  static addMemberToGroup(group: Group, userId: string): Group {
    if (!group.members.includes(userId)) {
      return {
        ...group,
        members: [...group.members, userId],
        updatedAt: new Date(),
      };
    }
    return group;
  }

  static removeMemberFromGroup(group: Group, userId: string): Group {
    return {
      ...group,
      members: group.members.filter(id => id !== userId),
      updatedAt: new Date(),
    };
  }
}

