// セメスター種別
export type SemesterType = "spring" | "fall";

// --- モックDBの生データ1レコード ---
export interface RankingRecord {
  userId: string;
  userName: string; // ニックネーム（表示名）
  submissionCount: number;
  semester: SemesterType;
  year: number; // 学年度（例: 2025）
  // 表示用フィールド（任意）
  avatarKey?: string; // getUserAvatar() に渡すキー
  level?: number;
  title?: string;
  experience?: number;
  university?: string;
  department?: string;
  departmentDetail?: string;
  grade?: number;
  hometown?: string;
}

// --- UI に渡すランキング結果 ---
export interface DisplayRanking {
  userId: string;
  nickname: string;
  submissionCount: number;
  rank: number;
  avatarKey?: string;
  level: number;
  title: string;
  experience: number;
  university?: string;
  department?: string;
  departmentDetail?: string;
  grade?: number;
  hometown?: string;
}
