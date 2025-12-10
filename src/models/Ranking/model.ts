import { Achievement, LevelUpReward, Ranking } from "./types";

export class RankingModel {
  static createRanking(data: Partial<Ranking>): Ranking {
    return {
      id: data.id || "",
      userId: data.userId || "",
      nickname: data.nickname || "",
      avatar: data.avatar,
      level: data.level || 1,
      title: data.title || "初心者",
      experience: data.experience || 0,
      submittedAssignments: data.submittedAssignments || 0,
      rank: data.rank || 1,
      semester: data.semester || "",
    };
  }

  static createAchievement(data: Partial<Achievement>): Achievement {
    return {
      id: data.id || "",
      title: data.title || "",
      description: data.description || "",
      icon: data.icon || "🏆",
      condition: data.condition || {
        type: "submission_count",
        value: 0,
      },
      reward: data.reward || {
        experience: 0,
      },
      isUnlocked: data.isUnlocked || false,
      unlockedAt: data.unlockedAt,
    };
  }

  static calculateRank(rankings: Ranking[]): Ranking[] {
    return rankings
      .sort((a, b) => b.experience - a.experience)
      .map((ranking, index) => ({
        ...ranking,
        rank: index + 1,
      }));
  }

  static getLevelUpRewards(): LevelUpReward[] {
    return [
      {
        level: 1,
        title: "初心者",
        experienceRequired: 0,
        rewards: { experience: 0, title: "初心者" },
      },
      {
        level: 2,
        title: "見習い",
        experienceRequired: 100,
        rewards: { experience: 10, title: "見習い" },
      },
      {
        level: 3,
        title: "修行中",
        experienceRequired: 200,
        rewards: { experience: 20, title: "修行中" },
      },
      {
        level: 4,
        title: "中級者",
        experienceRequired: 300,
        rewards: { experience: 30, title: "中級者" },
      },
      {
        level: 5,
        title: "上級者",
        experienceRequired: 400,
        rewards: { experience: 40, title: "上級者" },
      },
      {
        level: 6,
        title: "達人",
        experienceRequired: 500,
        rewards: { experience: 50, title: "達人" },
      },
      {
        level: 7,
        title: "マスター",
        experienceRequired: 600,
        rewards: { experience: 60, title: "マスター" },
      },
      {
        level: 8,
        title: "伝説",
        experienceRequired: 700,
        rewards: { experience: 70, title: "伝説" },
      },
      {
        level: 9,
        title: "神",
        experienceRequired: 800,
        rewards: { experience: 80, title: "神" },
      },
    ];
  }
}
