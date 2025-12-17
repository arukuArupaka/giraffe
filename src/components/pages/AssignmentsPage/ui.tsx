import { Icon } from "@/src/components/atoms/Icon";
import { CustomText } from "@/src/components/atoms/Text";
import { THEME } from "@/src/constants/theme";
import { NavigationService } from "@/src/repositories/navigation";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

// 締切日から残り日数を計算する関数
const calculateDaysLeft = (deadline: string): number => {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // 時刻をリセット

  const deadlineDate = new Date(deadline);
  deadlineDate.setHours(0, 0, 0, 0); // 時刻をリセット

  const diffTime = deadlineDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays;
};

interface Assignment {
  id: string;
  title: string;
  subject: string;
  deadline: string;
  isSubmitted: boolean;
}

const mockAssignments: Assignment[] = [
  {
    id: "1",
    title: "データベース設計レポート",
    subject: "データベース",
    deadline: "2025-12-20",
    isSubmitted: true,
  },
  {
    id: "2",
    title: "アルゴリズム課題",
    subject: "アルゴリズム",
    deadline: "2025-12-25",
    isSubmitted: false,
  },
  {
    id: "3",
    title: "Webアプリケーション開発",
    subject: "Web開発",
    deadline: "2025-12-30",
    isSubmitted: false,
  },
];

export const AssignmentsPageUI: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<
    "all" | "pending" | "submitted"
  >("all");

  const filteredAssignments = mockAssignments.filter((assignment) => {
    switch (selectedFilter) {
      case "pending":
        return !assignment.isSubmitted;
      case "submitted":
        return assignment.isSubmitted;
      default:
        return true;
    }
  });

  const handleAddAssignment = () => {
    NavigationService.navigate("/assignment/create");
  };

  const handleAssignmentPress = (assignmentId: string) => {
    NavigationService.navigate("/assignment/[id]", { id: assignmentId });
  };

  const renderAssignmentItem = ({ item }: { item: Assignment }) => {
    const daysLeft = calculateDaysLeft(item.deadline);

    return (
      <TouchableOpacity
        style={styles.assignmentCard}
        onPress={() => handleAssignmentPress(item.id)}
      >
        <View style={styles.assignmentHeader}>
          <CustomText variant="body" weight="medium">
            {item.title}
          </CustomText>
          <View
            style={[
              styles.statusBadge,
              item.isSubmitted ? styles.submittedBadge : styles.pendingBadge,
            ]}
          >
            <CustomText variant="caption" color="inverse">
              {item.isSubmitted ? "提出済み" : "未提出"}
            </CustomText>
          </View>
        </View>

        <CustomText variant="caption" color="secondary" style={styles.subject}>
          {item.subject}
        </CustomText>

        <View style={styles.assignmentFooter}>
          <View style={styles.deadlineInfo}>
            <Icon
              name="calendar"
              size={16}
              color={THEME.colors.text.secondary}
            />
            <CustomText variant="caption" color="secondary">
              締切: {item.deadline}
            </CustomText>
          </View>

          {!item.isSubmitted && (
            <CustomText
              variant="caption"
              color={daysLeft <= 3 ? "error" : "secondary"}
            >
              {daysLeft > 0
                ? `${daysLeft}日後`
                : daysLeft === 0
                ? "今日"
                : `${Math.abs(daysLeft)}日超過`}
            </CustomText>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* ステータスカード */}
      <View style={styles.statusCard}>
        <View style={styles.statusCardInner}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarCircle}>
              <Image
                source={require("../../../../assets/images/giraffe.png")}
                style={styles.avatar}
              />
            </View>
            <CustomText variant="caption" style={styles.rankText}>
              上級者
            </CustomText>
          </View>
          <View style={styles.statusTextContainer}>
            <CustomText variant="body" weight="medium" style={styles.nameText}>
              ひでと
            </CustomText>
            <CustomText variant="body" style={styles.statusText}>
              Lv：5
            </CustomText>
            <CustomText variant="body" style={styles.statusText}>
              経験値：450
            </CustomText>
            <CustomText variant="body" style={styles.submittedText}>
              提出済み：<CustomText style={styles.greenText}>23</CustomText>
            </CustomText>
          </View>
        </View>
      </View>

      {/* 課題追加ボタン */}
      <TouchableOpacity
        style={styles.addAssignmentCard}
        onPress={handleAddAssignment}
      >
        <Icon name="add-circle" size={32} color="#fff" />
        <View style={styles.addAssignmentContent}>
          <CustomText
            variant="body"
            weight="medium"
            style={styles.addAssignmentTitle}
          >
            課題を追加
          </CustomText>
          <CustomText variant="caption" style={styles.addAssignmentSubtitle}>
            新しい課題を登録
          </CustomText>
        </View>
        <Icon name="chevron-forward" size={20} color="#fff" />
      </TouchableOpacity>

      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[
            styles.filterButton,
            selectedFilter === "all" && styles.activeFilter,
          ]}
          onPress={() => setSelectedFilter("all")}
        >
          <CustomText
            variant="caption"
            color={selectedFilter === "all" ? "inverse" : "secondary"}
          >
            すべて
          </CustomText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterButton,
            selectedFilter === "pending" && styles.activeFilter,
          ]}
          onPress={() => setSelectedFilter("pending")}
        >
          <CustomText
            variant="caption"
            color={selectedFilter === "pending" ? "inverse" : "secondary"}
          >
            未提出
          </CustomText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterButton,
            selectedFilter === "submitted" && styles.activeFilter,
          ]}
          onPress={() => setSelectedFilter("submitted")}
        >
          <CustomText
            variant="caption"
            color={selectedFilter === "submitted" ? "inverse" : "secondary"}
          >
            提出済み
          </CustomText>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredAssignments}
        renderItem={renderAssignmentItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background.primary,
  },
  addButton: {
    paddingHorizontal: THEME.spacing.md,
  },
  /** ステータスカード */
  statusCard: {
    backgroundColor: "#222",
    borderRadius: 16,
    borderWidth: 3,
    borderColor: "#fff",
    padding: 15,
    marginHorizontal: 16,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  statusCardInner: {
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 8,
  },
  avatarContainer: {
    alignItems: "center",
    marginRight: 55,
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#fff",
    borderWidth: 3,
    borderColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  avatar: {
    width: 65,
    height: 65,
    resizeMode: "contain",
  },
  rankText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  statusTextContainer: {
    justifyContent: "center",
    flex: 1,
  },
  nameText: {
    fontSize: 20,
    color: "#fff",
    marginBottom: 6,
    fontWeight: "600",
  },
  statusText: {
    color: "#fff",
    fontSize: 15,
    marginBottom: 3,
  },
  submittedText: {
    color: "#fff",
    fontSize: 15,
  },
  greenText: {
    color: "#23c02f",
    fontWeight: "700",
  },
  /** 課題追加ボタン */
  addAssignmentCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#222",
    borderRadius: 16,
    borderWidth: 3,
    borderColor: "#fff",
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  addAssignmentContent: {
    flex: 1,
    marginLeft: 12,
  },
  addAssignmentTitle: {
    color: "#fff",
    fontSize: 16,
  },
  addAssignmentSubtitle: {
    color: "#ccc",
    fontSize: 14,
    marginTop: 2,
  },
  filterContainer: {
    flexDirection: "row",
    paddingVertical: THEME.spacing.sm,
    paddingHorizontal: THEME.spacing.lg,
    gap: THEME.spacing.sm,
  },
  filterButton: {
    paddingVertical: THEME.spacing.sm,
    paddingHorizontal: THEME.spacing.md,
    borderRadius: THEME.borderRadius.full,
    backgroundColor: THEME.colors.background.primary,
    borderWidth: 1,
    borderColor: THEME.colors.border.primary,
  },
  activeFilter: {
    backgroundColor: THEME.colors.primary[500],
    borderColor: THEME.colors.primary[500],
  },
  listContainer: {
    paddingHorizontal: THEME.spacing.lg,
    paddingTop: THEME.spacing.sm,
    paddingBottom: THEME.spacing.lg,
  },
  assignmentCard: {
    backgroundColor: THEME.colors.background.primary,
    padding: THEME.spacing.md,
    borderRadius: THEME.borderRadius.lg,
    marginBottom: THEME.spacing.sm,
    ...THEME.shadows.sm,
  },
  assignmentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: THEME.spacing.xs,
  },
  statusBadge: {
    paddingHorizontal: THEME.spacing.sm,
    paddingVertical: THEME.spacing.xs,
    borderRadius: THEME.borderRadius.sm,
  },
  submittedBadge: {
    backgroundColor: THEME.colors.success,
  },
  pendingBadge: {
    backgroundColor: THEME.colors.warning,
  },
  subject: {
    marginBottom: THEME.spacing.sm,
  },
  assignmentFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  deadlineInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: THEME.spacing.xs,
  },
});
