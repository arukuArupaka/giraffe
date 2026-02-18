import { Icon } from "@/src/components/atoms/Icon";
import { CustomText } from "@/src/components/atoms/Text";
import { THEME } from "@/src/constants/theme";
import { AssignmentModel } from "@/src/models/Assignment/model";
import { Assignment } from "@/src/models/Assignment/types";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

// モックデータ - 実際はAPIから取得
const mockAssignmentDetails: Record<string, Assignment> = {
  "1": {
    id: "1",
    userId: "user1",
    title: "データベース設計レポート",
    subject: "データベース",
    dayOfWeek: "月曜日",
    period: 1,
    deadline: new Date("2025-12-20"),
    isSubmitted: false,
    content: "ER図と正規化を考慮した\nデータベース設計レポートを提出する",
    submissionMethod: "manaba",
    submissionFormat: "pdf",
    attachments: ["要件資料.pdf"],
    tags: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  "2": {
    id: "2",
    userId: "user1",
    title: "アルゴリズム課題",
    subject: "アルゴリズム",
    dayOfWeek: "水曜日",
    period: 2,
    deadline: new Date("2025-12-25"),
    isSubmitted: false,
    content: "ソートアルゴリズムの実装と分析",
    submissionMethod: "respon",
    submissionFormat: "word",
    attachments: [],
    tags: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  "3": {
    id: "3",
    userId: "user1",
    title: "Webアプリケーション開発",
    subject: "Web開発",
    dayOfWeek: "金曜日",
    period: 4,
    deadline: new Date("2025-12-30"),
    isSubmitted: false,
    content: "React/Next.jsを使用したWebアプリケーションの開発",
    submissionMethod: "manaba",
    submissionFormat: "pdf",
    attachments: ["開発要件.pdf", "デザイン資料.pdf"],
    tags: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
};

export default function AssignmentDetailPage() {
  const { id } = useLocalSearchParams();
  const assignment = mockAssignmentDetails[id as string];

  // 残り日数を動的に計算（共通関数を使用）
  const daysLeft = assignment
    ? AssignmentModel.calculateDaysLeft(assignment.deadline)
    : 0;

  if (!assignment) {
    return (
      <View style={styles.container}>
        <CustomText>課題が見つかりません</CustomText>
      </View>
    );
  }

  // 締切日を文字列形式に変換
  const deadlineStr = AssignmentModel.formatDeadline(assignment.deadline);

  return (
    <ScrollView style={styles.container}>
      {/* ヘッダー */}
      <View style={styles.header}>
        <CustomText variant="h3" weight="semibold" style={styles.title}>
          {assignment.title}
        </CustomText>
      </View>

      {/* ステータス＆締切 */}
      <View style={styles.statusSection}>
        <View style={styles.statusBar}>
          <View style={styles.statusLeft}>
            <View
              style={[
                styles.statusDot,
                assignment.isSubmitted
                  ? styles.submittedDot
                  : styles.pendingDot,
              ]}
            />
            <CustomText variant="body" weight="semibold">
              {assignment.isSubmitted ? "提出済み" : "未提出"}
            </CustomText>
          </View>
          <View style={styles.deadlineContainer}>
            <Icon name="time" size={20} color={THEME.colors.warning} />
            <CustomText variant="body" weight="medium" style={styles.deadline}>
              {deadlineStr}
            </CustomText>
            <CustomText variant="body" color="secondary">
              {daysLeft > 0
                ? `（あと${daysLeft}日）`
                : daysLeft === 0
                ? "（今日が締切）"
                : `（${Math.abs(daysLeft)}日超過）`}
            </CustomText>
          </View>
        </View>
      </View>

      {/* 課題情報カード */}
      <View style={styles.card}>
        <View style={styles.cardRow}>
          <View style={styles.iconContainer}>
            <Icon name="book" size={24} color="#60a5fa" />
          </View>
          <View style={styles.cardContent}>
            <CustomText variant="caption" color="secondary">
              科目名
            </CustomText>
            <CustomText variant="body" weight="semibold">
              {assignment.subject}
            </CustomText>
          </View>
        </View>

        <View style={[styles.cardRow, styles.cardRowLast]}>
          <View style={styles.iconContainer}>
            <Icon name="document-text" size={24} color="#60a5fa" />
          </View>
          <View style={styles.cardContent}>
            <CustomText variant="caption" color="secondary">
              課題内容
            </CustomText>
            <CustomText variant="body" style={styles.contentText}>
              {assignment.content}
            </CustomText>
          </View>
        </View>
      </View>

      {/* 提出関連情報 */}
      <View style={styles.card}>
        <View style={styles.cardRow}>
          <View style={styles.iconContainer}>
            <Icon name="cloud-upload" size={24} color="#60a5fa" />
          </View>
          <View style={styles.cardContent}>
            <CustomText variant="caption" color="secondary">
              提出方法
            </CustomText>
            <CustomText variant="body" weight="medium">
              ・{assignment.submissionMethod}
            </CustomText>
            <CustomText variant="body" weight="medium">
              ・{assignment.submissionFormat}提出
            </CustomText>
          </View>
        </View>

        {assignment.attachments && assignment.attachments.length > 0 && (
          <View style={[styles.cardRow, styles.cardRowLast]}>
            <View style={styles.iconContainer}>
              <Icon name="attach" size={24} color="#60a5fa" />
            </View>
            <View style={styles.cardContent}>
              <CustomText variant="caption" color="secondary">
                添付資料
              </CustomText>
              {assignment.attachments.map(
                (attachment: string, index: number) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.attachmentItem}
                    onPress={() => {}}
                  >
                    <Icon
                      name="document"
                      size={16}
                      color={THEME.colors.text.secondary}
                    />
                    <CustomText variant="body" style={styles.attachmentText}>
                      {attachment}
                    </CustomText>
                  </TouchableOpacity>
                )
              )}
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background.secondary,
  },
  header: {
    backgroundColor: THEME.colors.background.primary,
    padding: THEME.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border.primary,
  },
  title: {},
  statusSection: {
    backgroundColor: THEME.colors.background.primary,
    padding: THEME.spacing.lg,
    marginBottom: THEME.spacing.md,
  },
  statusBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statusLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: THEME.spacing.sm,
  },
  submittedDot: {
    backgroundColor: THEME.colors.success,
  },
  pendingDot: {
    backgroundColor: THEME.colors.warning,
  },
  deadlineContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  deadline: {
    marginLeft: THEME.spacing.xs,
    marginRight: THEME.spacing.xs,
  },
  card: {
    backgroundColor: THEME.colors.background.primary,
    marginHorizontal: THEME.spacing.lg,
    marginBottom: THEME.spacing.md,
    borderRadius: THEME.borderRadius.lg,
    padding: THEME.spacing.lg,
    ...THEME.shadows.sm,
  },
  cardRow: {
    flexDirection: "row",
    paddingBottom: THEME.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border.primary,
    marginBottom: THEME.spacing.md,
  },
  cardRowLast: {
    borderBottomWidth: 0,
    marginBottom: 0,
    paddingBottom: 0,
  },
  iconContainer: {
    marginRight: THEME.spacing.md,
    justifyContent: "flex-start",
    paddingTop: 2,
  },
  cardContent: {
    flex: 1,
  },
  contentText: {
    marginTop: THEME.spacing.xs,
    lineHeight: 22,
  },
  attachmentItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.background.secondary,
    padding: THEME.spacing.sm,
    borderRadius: THEME.borderRadius.md,
    marginTop: THEME.spacing.xs,
  },
  attachmentText: {
    marginLeft: THEME.spacing.xs,
  },
});
