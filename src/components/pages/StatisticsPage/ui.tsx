import { Icon } from "@/src/components/atoms/Icon";
import { CustomText } from "@/src/components/atoms/Text";
import { THEME } from "@/src/constants/theme";
import { ChartDataPoint, Statistics } from "@/src/models/Statistics/types";
import React from "react";
import {
  ActivityIndicator,
  Dimensions,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { LineChart } from "react-native-gifted-charts";

const { width } = Dimensions.get("window");

interface StatisticsPageUIProps {
  statistics: Statistics | null;
  isLoading: boolean;
  error: string | null;
  onRefresh: () => void;
}

export const StatisticsPageUI: React.FC<StatisticsPageUIProps> = ({
  statistics,
  isLoading,
  error,
  onRefresh,
}) => {
  // グラフ用のデータを準備
  const chartData: ChartDataPoint[] = React.useMemo(() => {
    if (!statistics) return [];

    return statistics.dailyStats.map((stat) => ({
      value: stat.submissionCount,
      label: stat.date.split("-")[2], // 日付の「日」部分
      date: stat.date,
      dataPointText: String(stat.submissionCount),
    }));
  }, [statistics]);

  // ローディング表示
  if (isLoading && !statistics) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={THEME.colors.primary[500]} />
        <CustomText variant="body" color="secondary" style={styles.loadingText}>
          統計情報を読み込み中...
        </CustomText>
      </View>
    );
  }

  // エラー表示
  if (error && !statistics) {
    return (
      <View style={styles.errorContainer}>
        <Icon name="alert-circle" size={48} color={THEME.colors.error} />
        <CustomText variant="body" color="secondary" style={styles.errorText}>
          {error}
        </CustomText>
      </View>
    );
  }

  if (!statistics) {
    return null;
  }

  const { summary, subjectStats } = statistics;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      refreshControl={
        <RefreshControl
          refreshing={isLoading}
          onRefresh={onRefresh}
          colors={[THEME.colors.primary[500]]}
          tintColor={THEME.colors.primary[500]}
        />
      }
    >
      {/* サマリーカード */}
      <View style={styles.summaryContainer}>
        <CustomText variant="h3" weight="bold" style={styles.sectionTitle}>
          📊 概要
        </CustomText>

        <View style={styles.summaryGrid}>
          <View style={styles.summaryCard}>
            <CustomText variant="h2" weight="bold" color="primary">
              {summary.totalSubmissions}
            </CustomText>
            <CustomText variant="caption" color="secondary">
              総提出数
            </CustomText>
          </View>

          <View style={styles.summaryCard}>
            <CustomText variant="h2" weight="bold" color="success">
              {summary.completionRate}%
            </CustomText>
            <CustomText variant="caption" color="secondary">
              完了率
            </CustomText>
          </View>

          <View style={styles.summaryCard}>
            <CustomText variant="h2" weight="bold" color="secondary">
              {summary.currentStreak}
            </CustomText>
            <CustomText variant="caption" color="secondary">
              連続提出日数
            </CustomText>
          </View>

          <View style={styles.summaryCard}>
            <CustomText variant="h2" weight="bold" color="primary">
              {summary.averageSubmissionsPerWeek}
            </CustomText>
            <CustomText variant="caption" color="secondary">
              週平均提出数
            </CustomText>
          </View>
        </View>
      </View>

      {/* グラフセクション */}
      <View style={styles.chartContainer}>
        <CustomText variant="h3" weight="bold" style={styles.sectionTitle}>
          📈 提出履歴（過去30日間）
        </CustomText>

        <View style={styles.chartWrapper}>
          {chartData.length > 0 ? (
            <>
              <View style={styles.chartArea}>
                {/* 縦軸ラベル：1文字ずつ縦に積む */}
                <View style={styles.yAxisLabelContainer}>
                  {"提出数".split("").map((char, idx) => (
                    <CustomText
                      key={idx}
                      variant="caption"
                      color="secondary"
                      style={styles.yAxisLabelChar}
                    >
                      {char}
                    </CustomText>
                  ))}
                </View>
                <LineChart
                  data={chartData}
                  width={width - THEME.spacing.lg * 5}
                  height={220}
                  spacing={30}
                  thickness={3}
                  color={THEME.colors.primary[500]}
                  startFillColor={THEME.colors.primary[200]}
                  endFillColor={THEME.colors.primary[50]}
                  startOpacity={0.9}
                  endOpacity={0.2}
                  initialSpacing={10}
                  noOfSections={5}
                  yAxisColor={THEME.colors.gray[300]}
                  xAxisColor={THEME.colors.gray[300]}
                  yAxisTextStyle={{
                    color: THEME.colors.text.secondary,
                    fontSize: 12,
                  }}
                  xAxisLabelTextStyle={{
                    color: THEME.colors.text.secondary,
                    fontSize: 10,
                  }}
                  dataPointsColor={THEME.colors.primary[600]}
                  dataPointsRadius={4}
                  textColor={THEME.colors.text.primary}
                  textFontSize={12}
                  areaChart
                  hideRules
                  hideDataPoints={false}
                />
              </View>
              {/* 横軸ラベル */}
              <CustomText
                variant="caption"
                color="secondary"
                style={styles.xAxisLabel}
              >
                日付（日）
              </CustomText>
            </>
          ) : (
            <View style={styles.noDataContainer}>
              <CustomText variant="body" color="secondary">
                データがありません
              </CustomText>
            </View>
          )}
        </View>

        <View style={styles.chartLegend}>
          <View style={styles.legendItem}>
            <View
              style={[
                styles.legendDot,
                { backgroundColor: THEME.colors.primary[500] },
              ]}
            />
            <CustomText variant="caption" color="secondary">
              提出数
            </CustomText>
          </View>
        </View>
      </View>

      {/* 科目別統計 */}
      <View style={styles.subjectContainer}>
        <CustomText variant="h3" weight="bold" style={styles.sectionTitle}>
          📚 科目別完了率
        </CustomText>

        {subjectStats.map((subject) => (
          <View key={subject.subject} style={styles.subjectCard}>
            <View style={styles.subjectHeader}>
              <CustomText variant="body" weight="medium">
                {subject.subject}
              </CustomText>
              <CustomText variant="body" weight="bold" color="primary">
                {subject.completionRate.toFixed(1)}%
              </CustomText>
            </View>

            <View style={styles.progressBarContainer}>
              <View
                style={[
                  styles.progressBar,
                  { width: `${subject.completionRate}%` },
                ]}
              />
            </View>

            <CustomText variant="caption" color="secondary">
              {subject.submittedAssignments} / {subject.totalAssignments} 件提出
            </CustomText>
          </View>
        ))}
      </View>

      {/* その他の統計情報 */}
      <View style={styles.additionalStats}>
        <CustomText variant="h3" weight="bold" style={styles.sectionTitle}>
          🏆 その他の記録
        </CustomText>

        <View style={styles.statRow}>
          <Icon name="flame" size={24} color={THEME.colors.warning} />
          <View style={styles.statContent}>
            <CustomText variant="body" weight="medium">
              最長連続提出記録
            </CustomText>
            <CustomText variant="h3" weight="bold" color="primary">
              {summary.longestStreak} 日
            </CustomText>
          </View>
        </View>

        <View style={styles.statRow}>
          <Icon name="calendar" size={24} color={THEME.colors.success} />
          <View style={styles.statContent}>
            <CustomText variant="body" weight="medium">
              最も活動的な曜日
            </CustomText>
            <CustomText variant="h3" weight="bold" color="success">
              {summary.mostProductiveDay}曜日
            </CustomText>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background.secondary,
  },
  scrollContent: {
    padding: THEME.spacing.lg,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: THEME.colors.background.secondary,
  },
  loadingText: {
    marginTop: THEME.spacing.md,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: THEME.colors.background.secondary,
    padding: THEME.spacing.xl,
  },
  errorText: {
    marginTop: THEME.spacing.md,
    textAlign: "center",
  },
  sectionTitle: {
    marginBottom: THEME.spacing.md,
  },
  summaryContainer: {
    marginBottom: THEME.spacing.lg,
  },
  summaryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: THEME.spacing.sm,
  },
  summaryCard: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: THEME.colors.background.primary,
    padding: THEME.spacing.md,
    borderRadius: THEME.borderRadius.lg,
    alignItems: "center",
    ...THEME.shadows.sm,
  },
  chartContainer: {
    backgroundColor: THEME.colors.background.primary,
    padding: THEME.spacing.lg,
    borderRadius: THEME.borderRadius.lg,
    marginBottom: THEME.spacing.lg,
    ...THEME.shadows.sm,
  },
  chartWrapper: {
    alignItems: "center",
    marginVertical: THEME.spacing.md,
  },
  noDataContainer: {
    height: 220,
    justifyContent: "center",
    alignItems: "center",
  },
  chartArea: {
    flexDirection: "row",
    alignItems: "center",
  },
  yAxisLabelContainer: {
    width: 16,
    height: 220,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 4,
  },
  yAxisLabelChar: {
    lineHeight: 16,
    textAlign: "center",
  },
  xAxisLabel: {
    textAlign: "center",
    marginTop: THEME.spacing.sm,
  },
  chartLegend: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: THEME.spacing.md,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: THEME.spacing.sm,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: THEME.spacing.xs,
  },
  subjectContainer: {
    marginBottom: THEME.spacing.lg,
  },
  subjectCard: {
    backgroundColor: THEME.colors.background.primary,
    padding: THEME.spacing.md,
    borderRadius: THEME.borderRadius.lg,
    marginBottom: THEME.spacing.sm,
    ...THEME.shadows.sm,
  },
  subjectHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: THEME.spacing.sm,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: THEME.colors.gray[200],
    borderRadius: THEME.borderRadius.sm,
    marginBottom: THEME.spacing.xs,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    backgroundColor: THEME.colors.primary[500],
    borderRadius: THEME.borderRadius.sm,
  },
  additionalStats: {
    marginBottom: THEME.spacing.lg,
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.background.primary,
    padding: THEME.spacing.md,
    borderRadius: THEME.borderRadius.lg,
    marginBottom: THEME.spacing.sm,
    ...THEME.shadows.sm,
  },
  statContent: {
    marginLeft: THEME.spacing.md,
    flex: 1,
  },
});
