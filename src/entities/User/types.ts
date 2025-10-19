export interface User {
  id: string;
  nickname: string;
  email: string;
  department: string; // 学科
  grade: number; // 学年
  level: number; // レベル
  experience: number; // 経験値
  title: string; // 称号
  avatar?: string; // アバター画像URL
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile {
  id: string;
  nickname: string;
  department: string;
  grade: number;
  level: number;
  title: string;
  avatar?: string;
}

export interface UserStats {
  totalAssignments: number;
  submittedAssignments: number;
  submissionRate: number;
  currentSemesterRank: number;
}

