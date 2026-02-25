import { Icon } from "@/src/components/atoms/Icon";
import { CustomText } from "@/src/components/atoms/Text";
import { THEME } from "@/src/constants/theme";
import { useRouter } from "expo-router";
import React, { useMemo } from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAchievements } from "../hooks/useAchievements";
import {
  ACHIEVEMENTS,
  Achievement,
  getCurrentTitle,
  isUnlocked,
} from "../utils/achievements";

type RowProps = {
  item: Achievement;
  nextRequiredLevel: number | null;
  unlocked: boolean;
  isCurrent: boolean;
};

const AchievementRow: React.FC<RowProps> = ({
  item,
  nextRequiredLevel,
  unlocked,
  isCurrent,
}) => {
  const levelLabel = unlocked
    ? null
    : nextRequiredLevel !== null
      ? `Lv.${item.requiredLevel}〜${nextRequiredLevel - 1}：???`
      : `Lv.${item.requiredLevel}：???`;

  return (
    <View style={[styles.row, isCurrent && styles.rowCurrent]}>
      <Icon
        name={unlocked ? "checkmark-circle" : "ellipse-outline"}
        size={26}
        color={unlocked ? THEME.colors.secondary[500] : THEME.colors.gray[300]}
      />
      <View style={styles.rowTextContainer}>
        {unlocked ? (
          <CustomText variant="body" weight="medium" style={styles.titleText}>
            {item.title}
          </CustomText>
        ) : (
          <CustomText variant="body" style={styles.lockedText}>
            {levelLabel}
          </CustomText>
        )}
      </View>
      {isCurrent && (
        <View style={styles.currentBadge}>
          <CustomText
            variant="caption"
            weight="semibold"
            style={styles.currentBadgeText}
          >
            現在
          </CustomText>
        </View>
      )}
    </View>
  );
};

const AchievementScreen: React.FC = () => {
  const router = useRouter();
  const { userLevel: currentLevel } = useAchievements("MOCK_USER");
  const currentTitle = useMemo(
    () => getCurrentTitle(currentLevel),
    [currentLevel],
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* ヘッダー */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Icon
            name="chevron-back"
            size={24}
            color={THEME.colors.text.primary}
          />
        </TouchableOpacity>
        <CustomText variant="h3" weight="semibold">
          実績
        </CustomText>
        <View style={{ width: 40 }} />
      </View>

      {/* 現在の称号サマリー */}
      <View style={styles.summaryCard}>
        <CustomText
          variant="caption"
          color="secondary"
          style={styles.summaryLabel}
        >
          現在の称号
        </CustomText>
        <CustomText variant="h2" weight="bold" color="primary">
          {currentTitle.title}
        </CustomText>
        <CustomText variant="caption" color="secondary">
          Lv.{currentLevel}
        </CustomText>
      </View>

      {/* 称号リスト */}
      <FlatList
        data={ACHIEVEMENTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => {
          const next = ACHIEVEMENTS[index + 1] ?? null;
          return (
            <AchievementRow
              item={item}
              nextRequiredLevel={next ? next.requiredLevel : null}
              unlocked={isUnlocked(item, currentLevel)}
              isCurrent={item.id === currentTitle.id}
            />
          );
        }}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default AchievementScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background.secondary,
  },

  // ヘッダー
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.sm,
    backgroundColor: THEME.colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border.primary,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },

  // サマリーカード
  summaryCard: {
    margin: THEME.spacing.md,
    padding: THEME.spacing.md,
    backgroundColor: THEME.colors.background.primary,
    borderRadius: THEME.borderRadius.lg,
    ...THEME.shadows.md,
  },
  summaryLabel: {
    marginBottom: THEME.spacing.xs,
  },

  // リスト
  listContent: {
    paddingHorizontal: THEME.spacing.md,
    paddingBottom: THEME.spacing.xl,
  },

  // 行
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.background.primary,
    paddingVertical: THEME.spacing.md,
    paddingHorizontal: THEME.spacing.md,
    borderRadius: THEME.borderRadius.lg,
    marginBottom: THEME.spacing.sm,
    ...THEME.shadows.sm,
  },
  rowCurrent: {
    borderWidth: 1.5,
    borderColor: THEME.colors.primary[400],
  },
  rowTextContainer: {
    flex: 1,
    marginLeft: THEME.spacing.md,
  },
  titleText: {
    color: THEME.colors.text.primary,
  },
  lockedText: {
    color: THEME.colors.text.tertiary,
  },

  // 現在バッジ
  currentBadge: {
    backgroundColor: THEME.colors.primary[50],
    borderRadius: THEME.borderRadius.full,
    paddingHorizontal: THEME.spacing.sm,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: THEME.colors.primary[300],
  },
  currentBadgeText: {
    color: THEME.colors.primary[600],
    fontSize: THEME.fontSize.xs,
  },
});
