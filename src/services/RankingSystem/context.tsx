import React, { createContext, ReactNode, useContext, useMemo } from "react";
import { DisplayRanking, SemesterType } from "../../models/Ranking/types";
import {
  getAnnualRankings,
  getCurrentSemester,
  getCurrentSemesterRankings,
} from "../../utils/ranking";
import { MOCK_RANKING_DB } from "./mockData";

interface RankingContextType {
  /** 今期（現在のセメスター）のランキング */
  currentSemesterRankings: DisplayRanking[];
  /** 通年（spring + fall 合算）のランキング */
  annualRankings: DisplayRanking[];
  /** 現在のセメスター情報 */
  currentSemesterInfo: { semester: SemesterType; year: number };
}

const RankingContext = createContext<RankingContextType | undefined>(undefined);

interface RankingProviderProps {
  children: ReactNode;
}

export const RankingProvider: React.FC<RankingProviderProps> = ({
  children,
}) => {
  const currentSemesterInfo = useMemo(() => getCurrentSemester(), []);

  // モックDBから純粋関数でランキングを計算（Supabase 移行時はここを差し替える）
  // currentSemesterInfo を両方に渡し getCurrentSemester() の呼び出しを一元化
  const currentSemesterRankings = useMemo(
    () => getCurrentSemesterRankings(MOCK_RANKING_DB, currentSemesterInfo),
    [currentSemesterInfo],
  );

  const annualRankings = useMemo(
    () => getAnnualRankings(MOCK_RANKING_DB, currentSemesterInfo.year),
    [currentSemesterInfo.year],
  );

  const value = useMemo<RankingContextType>(
    () => ({ currentSemesterRankings, annualRankings, currentSemesterInfo }),
    [currentSemesterRankings, annualRankings, currentSemesterInfo],
  );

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
