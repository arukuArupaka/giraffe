import React, { useState } from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";
import { NavigationService } from "../../shared/lib/navigation";
import { THEME } from "../../shared/styles/theme";
import { Icon } from "../../widgets/atoms/Icon";
import { CustomText } from "../../widgets/atoms/Text";

interface RankingUser {
  id: string;
  nickname: string;
  level: number;
  title: string;
  experience: number;
  submittedAssignments: number;
  rank: number;
  avatar?: string;
}

const mockRanking: RankingUser[] = [
  {
    id: "1",
    nickname: "勉強マスター",
    level: 8,
    title: "伝説",
    experience: 750,
    submittedAssignments: 45,
    rank: 1,
  },
  {
    id: "2",
    nickname: "課題キラー",
    level: 7,
    title: "マスター",
    experience: 650,
    submittedAssignments: 38,
    rank: 2,
  },
  {
    id: "3",
    nickname: "提出王",
    level: 6,
    title: "達人",
    experience: 580,
    submittedAssignments: 32,
    rank: 3,
  },
  {
    id: "4",
    nickname: "あなた",
    level: 5,
    title: "上級者",
    experience: 450,
    submittedAssignments: 23,
    rank: 4,
  },
];

export const RankingPageUI: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<"current" | "all">(
    "current"
  );

  const handleUserPress = (userId: string) => {
    NavigationService.navigate("/friend/[id]", { id: userId });
  };

  const renderRankingItem = ({ item }: { item: RankingUser }) => (
    <TouchableOpacity
      style={[
        styles.rankingCard,
        item.nickname === "あなた" && styles.currentUserCard,
      ]}
      onPress={() => handleUserPress(item.id)}
    >
      <View style={styles.rankContainer}>
        {item.rank <= 3 ? (
          <Icon
            name={
              item.rank === 1 ? "trophy" : item.rank === 2 ? "medal" : "ribbon"
            }
            size={24}
            color={
              item.rank === 1
                ? "#FFD700"
                : item.rank === 2
                ? "#C0C0C0"
                : "#CD7F32"
            }
          />
        ) : (
          <CustomText variant="h3" weight="bold" style={styles.rankNumber}>
            {item.rank}
          </CustomText>
        )}
      </View>

      <View style={styles.userInfo}>
        <CustomText variant="body" weight="medium">
          {item.nickname}
        </CustomText>
        <CustomText variant="caption" color="secondary">
          Lv.{item.level} {item.title}
        </CustomText>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <CustomText variant="caption" color="secondary">
            経験値
          </CustomText>
          <CustomText variant="body" weight="medium">
            {item.experience}
          </CustomText>
        </View>
        <View style={styles.statItem}>
          <CustomText variant="caption" color="secondary">
            提出数
          </CustomText>
          <CustomText variant="body" weight="medium">
            {item.submittedAssignments}
          </CustomText>
        </View>
      </View>
    </TouchableOpacity>
  );

  const currentUser = mockRanking.find((user) => user.nickname === "あなた");

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <CustomText variant="h2" weight="semibold">
          ランキング
        </CustomText>
        <View style={styles.periodSelector}>
          <TouchableOpacity
            style={[
              styles.periodButton,
              selectedPeriod === "current" && styles.activePeriod,
            ]}
            onPress={() => setSelectedPeriod("current")}
          >
            <CustomText
              variant="caption"
              color={selectedPeriod === "current" ? "inverse" : "secondary"}
            >
              今期
            </CustomText>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.periodButton,
              selectedPeriod === "all" && styles.activePeriod,
            ]}
            onPress={() => setSelectedPeriod("all")}
          >
            <CustomText
              variant="caption"
              color={selectedPeriod === "all" ? "inverse" : "secondary"}
            >
              全体
            </CustomText>
          </TouchableOpacity>
        </View>
      </View>

      {currentUser && (
        <View style={styles.currentUserCard}>
          <CustomText
            variant="h3"
            weight="semibold"
            style={styles.currentUserTitle}
          >
            あなたの順位
          </CustomText>
          <View style={styles.currentUserInfo}>
            <CustomText variant="h2" weight="bold" color="primary">
              #{currentUser.rank}
            </CustomText>
            <View style={styles.currentUserStats}>
              <CustomText variant="body" weight="medium">
                Lv.{currentUser.level} {currentUser.title}
              </CustomText>
              <CustomText variant="caption" color="secondary">
                経験値: {currentUser.experience} | 提出数:{" "}
                {currentUser.submittedAssignments}
              </CustomText>
            </View>
          </View>
        </View>
      )}

      <FlatList
        data={mockRanking}
        renderItem={renderRankingItem}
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
    backgroundColor: THEME.colors.background.secondary,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: THEME.spacing.lg,
    backgroundColor: THEME.colors.background.primary,
  },
  periodSelector: {
    flexDirection: "row",
    backgroundColor: THEME.colors.background.secondary,
    borderRadius: THEME.borderRadius.full,
    padding: THEME.spacing.xs,
  },
  periodButton: {
    paddingVertical: THEME.spacing.sm,
    paddingHorizontal: THEME.spacing.md,
    borderRadius: THEME.borderRadius.full,
  },
  activePeriod: {
    backgroundColor: THEME.colors.primary[500],
  },
  currentUserTitle: {
    marginBottom: THEME.spacing.md,
    textAlign: "center",
  },
  currentUserInfo: {
    alignItems: "center",
  },
  currentUserStats: {
    alignItems: "center",
    marginTop: THEME.spacing.sm,
  },
  listContainer: {
    padding: THEME.spacing.lg,
  },
  rankingCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.background.primary,
    padding: THEME.spacing.md,
    borderRadius: THEME.borderRadius.lg,
    marginBottom: THEME.spacing.sm,
    ...THEME.shadows.sm,
  },
  currentUserCard: {
    backgroundColor: THEME.colors.primary[50],
    borderWidth: 1,
    borderColor: THEME.colors.primary[200],
  },
  rankContainer: {
    width: 40,
    alignItems: "center",
    marginRight: THEME.spacing.md,
  },
  rankNumber: {
    color: THEME.colors.text.secondary,
  },
  userInfo: {
    flex: 1,
  },
  statsContainer: {
    flexDirection: "row",
    gap: THEME.spacing.lg,
  },
  statItem: {
    alignItems: "center",
  },
});

