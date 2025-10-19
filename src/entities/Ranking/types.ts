export interface Ranking {
  id: string;
  userId: string;
  nickname: string;
  avatar?: string;
  level: number;
  title: string;
  experience: number;
  submittedAssignments: number;
  rank: number;
  semester: string; // セメスター（例: "2024春"）
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: {
    type: 'submission_count' | 'level' | 'streak' | 'subject';
    value: number;
    subject?: string;
  };
  reward: {
    experience: number;
    title?: string;
  };
  isUnlocked: boolean;
  unlockedAt?: Date;
}

export interface LevelUpReward {
  level: number;
  title: string;
  experienceRequired: number;
  rewards: {
    experience: number;
    title: string;
  };
}

