/**
 * 称号（アチーブメント）の定義
 * UserModel.getTitleByLevel のレベルテーブルと対応
 */

export interface Achievement {
  id: string;
  title: string;
  requiredLevel: number;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: "beginner", title: "初心者", requiredLevel: 1 },
  { id: "apprentice", title: "見習い", requiredLevel: 2 },
  { id: "training", title: "修行中", requiredLevel: 3 },
  { id: "intermediate", title: "中級者", requiredLevel: 4 },
  { id: "advanced", title: "上級者", requiredLevel: 5 },
  { id: "expert", title: "達人", requiredLevel: 6 },
  { id: "master", title: "マスター", requiredLevel: 7 },
  { id: "legend", title: "伝説", requiredLevel: 8 },
  { id: "god", title: "神", requiredLevel: 9 },
];

/**
 * 指定レベルに対応する現在の称号を返す
 */
export function getCurrentTitle(level: number): Achievement {
  // レベル以下で最大の requiredLevel を持つ称号を返す
  const unlocked = ACHIEVEMENTS.filter((a) => a.requiredLevel <= level);
  return unlocked[unlocked.length - 1] ?? ACHIEVEMENTS[0];
}

/**
 * アチーブメントが解放済みかどうかを返す
 */
export function isUnlocked(item: Achievement, currentLevel: number): boolean {
  return currentLevel >= item.requiredLevel;
}
