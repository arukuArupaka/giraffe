export type Achievement = {
  id: string;
  title: string;
  requiredLevel: number;
  icon: string;
};

export const ACHIEVEMENTS: Achievement[] = [
  { id: "lv0", title: "初心", requiredLevel: 0, icon: "🌱" },
  { id: "lv5", title: "見習い", requiredLevel: 5, icon: "📖" },
  { id: "lv10", title: "熟練者", requiredLevel: 10, icon: "⚙️" },
  { id: "lv15", title: "名人", requiredLevel: 15, icon: "🎯" },
  { id: "lv20", title: "達人", requiredLevel: 20, icon: "🔥" },
  { id: "lv25", title: "匠", requiredLevel: 25, icon: "🛠️" },
  { id: "lv30", title: "覇者", requiredLevel: 30, icon: "👑" },
  { id: "lv35", title: "伝説", requiredLevel: 35, icon: "⚡" },
  { id: "lv40", title: "英雄", requiredLevel: 40, icon: "🦁" },
  { id: "lv45", title: "賢聖", requiredLevel: 45, icon: "🔮" },
  { id: "lv50", title: "神", requiredLevel: 50, icon: "✨" },
];

export const isUnlocked = (
  achievement: Achievement,
  currentLevel: number,
): boolean => currentLevel >= achievement.requiredLevel;

/** 現在レベルに対応する最新の称号を返す */
export const getCurrentTitle = (currentLevel: number): Achievement => {
  const unlocked = ACHIEVEMENTS.filter((a) => isUnlocked(a, currentLevel));
  return unlocked[unlocked.length - 1] ?? ACHIEVEMENTS[0];
};
