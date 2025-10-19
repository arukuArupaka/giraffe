import React, { createContext, ReactNode, useContext, useState } from "react";
import { RankingModel } from "../../entities/Ranking/model";
import { Ranking } from "../../entities/Ranking/types";

interface RankingContextType {
  currentSemesterRanking: Ranking[];
  userRank: Ranking | null;
  updateRanking: () => void;
  getUserRank: (userId: string) => Ranking | null;
  getTopUsers: (limit: number) => Ranking[];
  getRankingByLevel: (level: number) => Ranking[];
}

const RankingContext = createContext<RankingContextType | undefined>(undefined);

interface RankingProviderProps {
  children: ReactNode;
}

export const RankingProvider: React.FC<RankingProviderProps> = ({
  children,
}) => {
  const [currentSemesterRanking, setCurrentSemesterRanking] = useState<
    Ranking[]
  >([]);
  const [userRank, setUserRank] = useState<Ranking | null>(null);

  const updateRanking = () => {
    // ランキングデータを更新するロジック
    // 実際の実装では、APIから最新のランキングデータを取得
    const mockRankings: Ranking[] = [
      {
        id: "1",
        userId: "user1",
        nickname: "こうき",
        level: 8,
        title: "伝説",
        experience: 750,
        submittedAssignments: 45,
        rank: 1,
        semester: "2024春",
      },
      {
        id: "2",
        userId: "user2",
        nickname: "たいが",
        level: 7,
        title: "マスター",
        experience: 650,
        submittedAssignments: 38,
        rank: 2,
        semester: "2024春",
      },
      {
        id: "3",
        userId: "user3",
        nickname: "堀ちゃん",
        level: 6,
        title: "達人",
        experience: 580,
        submittedAssignments: 32,
        rank: 3,
        semester: "2024春",
      },
    ];

    const rankedData = RankingModel.calculateRank(mockRankings);
    setCurrentSemesterRanking(rankedData);
  };

  const getUserRank = (userId: string) => {
    return (
      currentSemesterRanking.find((ranking) => ranking.userId === userId) ||
      null
    );
  };

  const getTopUsers = (limit: number) => {
    return currentSemesterRanking.slice(0, limit);
  };

  const getRankingByLevel = (level: number) => {
    return currentSemesterRanking.filter((ranking) => ranking.level === level);
  };

  const value: RankingContextType = {
    currentSemesterRanking,
    userRank,
    updateRanking,
    getUserRank,
    getTopUsers,
    getRankingByLevel,
  };

  return (
    <RankingContext.Provider value={value}>{children}</RankingContext.Provider>
  );
};

export const useRanking = () => {
  const context = useContext(RankingContext);
  if (context === undefined) {
    throw new Error("useRanking must be used within a RankingProvider");
  }
  return context;
};
