// 統計情報の型定義

/**
 * 日ごとの提出統計データ
 */
export interface DailySubmissionStats {
  date: string; // YYYY-MM-DD 形式
  submissionCount: number; // その日の提出数
  dayOfWeek: string; // 曜日 (月, 火, 水, ...)
}

/**
 * 週ごとの統計データ
 */
export interface WeeklyStats {
  weekStart: string; // 週の開始日 (YYYY-MM-DD)
  weekEnd: string; // 週の終了日 (YYYY-MM-DD)
  totalSubmissions: number; // 週の合計提出数
  averagePerDay: number; // 日平均提出数
}

/**
 * 月ごとの統計データ
 */
export interface MonthlyStats {
  month: string; // YYYY-MM 形式
  totalSubmissions: number; // 月の合計提出数
  completionRate: number; // 完了率 (0-100)
  activeDay: number; // 活動日数
}

/**
 * 科目別統計データ
 */
export interface SubjectStats {
  subject: string; // 科目名
  totalAssignments: number; // 総課題数
  submittedAssignments: number; // 提出済み課題数
  completionRate: number; // 完了率 (0-100)
}

/**
 * 統計サマリー
 */
export interface StatisticsSummary {
  totalSubmissions: number; // 総提出数
  averageSubmissionsPerWeek: number; // 週平均提出数
  currentStreak: number; // 現在の連続提出日数
  longestStreak: number; // 最長連続提出日数
  mostProductiveDay: string; // 最も活動的な曜日
  completionRate: number; // 全体完了率
}

/**
 * 統計情報（全体）
 */
export interface Statistics {
  summary: StatisticsSummary;
  dailyStats: DailySubmissionStats[];
  weeklyStats?: WeeklyStats[];
  monthlyStats?: MonthlyStats[];
  subjectStats: SubjectStats[];
}

/**
 * 統計期間フィルター
 */
export type StatisticsPeriod = "week" | "month" | "semester" | "year" | "all";

/**
 * グラフ表示用のデータポイント
 */
export interface ChartDataPoint {
  value: number;
  label: string;
  date?: string;
  dataPointText?: string;
}
