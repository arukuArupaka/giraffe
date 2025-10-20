import { User, UserProfile, UserStats } from './types';

export class UserModel {
  static createUser(data: Partial<User>): User {
    return {
      id: data.id || '',
      nickname: data.nickname || '',
      email: data.email || '',
      department: data.department || '',
      grade: data.grade || 1,
      level: data.level || 1,
      experience: data.experience || 0,
      title: data.title || '初心者',
      avatar: data.avatar,
      createdAt: data.createdAt || new Date(),
      updatedAt: data.updatedAt || new Date(),
    };
  }

  static calculateLevel(experience: number): number {
    // 経験値からレベルを計算（100経験値で1レベルアップ）
    return Math.floor(experience / 100) + 1;
  }

  static getTitleByLevel(level: number): string {
    const titles = [
      '初心者',
      '見習い',
      '修行中',
      '中級者',
      '上級者',
      '達人',
      'マスター',
      '伝説',
      '神',
    ];
    return titles[Math.min(level - 1, titles.length - 1)] || '初心者';
  }

  static calculateSubmissionRate(stats: UserStats): number {
    if (stats.totalAssignments === 0) return 0;
    return (stats.submittedAssignments / stats.totalAssignments) * 100;
  }
}

