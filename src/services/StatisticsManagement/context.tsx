import {
  DailySubmissionStats,
  Statistics,
  StatisticsPeriod,
  StatisticsSummary,
} from "@/src/models/Statistics/types";
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";

// コンテキストの型定義
interface StatisticsContextType {
  statistics: Statistics | null;
  isLoading: boolean;
  error: string | null;
  fetchStatistics: (period: StatisticsPeriod) => Promise<void>;
  refreshStatistics: () => Promise<void>;
}

// コンテキストの作成
const StatisticsContext = createContext<StatisticsContextType | undefined>(
  undefined,
);

// プロバイダーのProps型
interface StatisticsProviderProps {
  children: ReactNode;
}

/**
 * モックデータを生成（将来的にはSupabaseから取得）
 * プロバイダーに依存しない純粋関数としてコンポーネント外に定義
 */
const generateMockData = (_period: StatisticsPeriod): Statistics => {
  // 現在の日付から過去30日分のデータを生成
  const today = new Date();
  const dailyStats: DailySubmissionStats[] = [];

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);

    const dayOfWeek = ["日", "月", "火", "水", "木", "金", "土"][date.getDay()];
    const submissionCount = Math.floor(Math.random() * 7);

    dailyStats.push({
      date: date.toISOString().split("T")[0],
      submissionCount,
      dayOfWeek,
    });
  }

  // サマリー情報
  const totalSubmissions = dailyStats.reduce(
    (sum, day) => sum + day.submissionCount,
    0,
  );

  const summary: StatisticsSummary = {
    totalSubmissions,
    averageSubmissionsPerWeek: parseFloat((totalSubmissions / 4).toFixed(1)),
    currentStreak: 5,
    longestStreak: 12,
    mostProductiveDay: "水",
    completionRate: 85.5,
  };

  return {
    summary,
    dailyStats,
    subjectStats: [
      {
        subject: "プログラミング演習",
        totalAssignments: 15,
        submittedAssignments: 13,
        completionRate: 86.7,
      },
      {
        subject: "データ構造論",
        totalAssignments: 10,
        submittedAssignments: 9,
        completionRate: 90.0,
      },
      {
        subject: "ソフトウェア工学",
        totalAssignments: 8,
        submittedAssignments: 7,
        completionRate: 87.5,
      },
    ],
  };
};

/**
 * 統計情報管理用コンテキストプロバイダー
 * 将来的にSupabaseからデータを取得する際の拡張を想定
 */
export const StatisticsProvider: React.FC<StatisticsProviderProps> = ({
  children,
}) => {
  const [statistics, setStatistics] = useState<Statistics | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * 統計情報を取得
   * @param period 取得期間
   */
  const fetchStatistics = useCallback(
    async (period: StatisticsPeriod = "month"): Promise<void> => {
      setIsLoading(true);
      setError(null);

      try {
        // TODO: 将来的にはSupabaseからデータを取得
        // const { data, error } = await supabase
        //   .from('assignment_submissions')
        //   .select('*')
        //   .gte('submitted_at', startDate)
        //   .lte('submitted_at', endDate);

        // 現在はモックデータを使用
        await new Promise((resolve) => setTimeout(resolve, 500)); // ローディング演出

        const mockData = generateMockData(period);
        setStatistics(mockData);
      } catch (err) {
        setError("統計情報の取得に失敗しました");
        console.error("Failed to fetch statistics:", err);
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  /**
   * 統計情報を再取得
   */
  const refreshStatistics = useCallback(async (): Promise<void> => {
    await fetchStatistics("month");
  }, [fetchStatistics]);

  const value: StatisticsContextType = {
    statistics,
    isLoading,
    error,
    fetchStatistics,
    refreshStatistics,
  };

  return (
    <StatisticsContext.Provider value={value}>
      {children}
    </StatisticsContext.Provider>
  );
};

/**
 * 統計情報コンテキストを使用するカスタムフック
 */
export const useStatistics = (): StatisticsContextType => {
  const context = useContext(StatisticsContext);
  if (!context) {
    throw new Error("useStatistics must be used within StatisticsProvider");
  }
  return context;
};
