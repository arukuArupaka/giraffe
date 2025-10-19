import React from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { NavigationService } from "../../shared/lib/navigation";
import { THEME } from "../../shared/styles/theme";
import { Icon } from "../../widgets/atoms/Icon";
import { CustomText } from "../../widgets/atoms/Text";

export const HomePageUI: React.FC = () => {
  const handleAddAssignment = () => {
    NavigationService.navigate("/assignment/create");
  };

  const handleViewAssignments = () => {
    NavigationService.navigate("/(tabs)/assignments");
  };

  const handleViewFriends = () => {
    NavigationService.navigate("/(tabs)/friends");
  };

  const handleViewRanking = () => {
    NavigationService.navigate("/(tabs)/ranking");
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <CustomText variant="h2" color="primary">
            Lv.5
          </CustomText>
          <CustomText variant="caption" color="secondary">
            現在のレベル
          </CustomText>
        </View>
        <View style={styles.statCard}>
          <CustomText variant="h2" color="secondary">
            450
          </CustomText>
          <CustomText variant="caption" color="secondary">
            経験値
          </CustomText>
        </View>
        <View style={styles.statCard}>
          <CustomText variant="h2" color="success">
            23
          </CustomText>
          <CustomText variant="caption" color="secondary">
            提出済み
          </CustomText>
        </View>
      </View>

      <View style={styles.quickActions}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={handleAddAssignment}
        >
          <Icon name="add-circle" size={32} color={THEME.colors.primary[500]} />
          <View style={styles.actionContent}>
            <CustomText variant="body" weight="medium">
              課題を追加
            </CustomText>
            <CustomText variant="caption" color="secondary">
              新しい課題を登録
            </CustomText>
          </View>
          <Icon
            name="chevron-forward"
            size={20}
            color={THEME.colors.text.tertiary}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={handleViewAssignments}
        >
          <Icon
            name="document-text"
            size={32}
            color={THEME.colors.secondary[500]}
          />
          <View style={styles.actionContent}>
            <CustomText variant="body" weight="medium">
              課題一覧
            </CustomText>
            <CustomText variant="caption" color="secondary">
              すべての課題を確認
            </CustomText>
          </View>
          <Icon
            name="chevron-forward"
            size={20}
            color={THEME.colors.text.tertiary}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard} onPress={handleViewFriends}>
          <Icon name="people" size={32} color={THEME.colors.info} />
          <View style={styles.actionContent}>
            <CustomText variant="body" weight="medium">
              友達
            </CustomText>
            <CustomText variant="caption" color="secondary">
              友達の状況を確認
            </CustomText>
          </View>
          <Icon
            name="chevron-forward"
            size={20}
            color={THEME.colors.text.tertiary}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard} onPress={handleViewRanking}>
          <Icon name="trophy" size={32} color={THEME.colors.warning} />
          <View style={styles.actionContent}>
            <CustomText variant="body" weight="medium">
              ランキング
            </CustomText>
            <CustomText variant="caption" color="secondary">
              順位を確認
            </CustomText>
          </View>
          <Icon
            name="chevron-forward"
            size={20}
            color={THEME.colors.text.tertiary}
          />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background.secondary,
  },
  statsContainer: {
    flexDirection: "row",
    padding: THEME.spacing.lg,
    justifyContent: "space-around",
  },
  statCard: {
    alignItems: "center",
    backgroundColor: THEME.colors.background.primary,
    padding: THEME.spacing.md,
    borderRadius: THEME.borderRadius.lg,
    minWidth: 80,
    ...THEME.shadows.sm,
  },
  quickActions: {
    padding: THEME.spacing.lg,
  },
  actionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.background.primary,
    padding: THEME.spacing.md,
    borderRadius: THEME.borderRadius.lg,
    marginBottom: THEME.spacing.sm,
    ...THEME.shadows.sm,
  },
  actionContent: {
    flex: 1,
    marginLeft: THEME.spacing.md,
  },
});

