import { Button } from "@/src/components/atoms/Button";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { THEME } from "../../../constants/theme";
import { NavigationService } from "../../../repositories/navigation";
import { Icon } from "../../atoms/Icon";
import { CustomText } from "../../atoms/Text";

export const ProfilePageUI: React.FC = () => {
  const handleEditProfile = () => {
    NavigationService.navigate("/profile/edit");
  };

  const handleSettings = () => {
    NavigationService.navigate("/profile/settings");
  };

  const handleViewAchievements = () => {
    NavigationService.navigate("/achievements");
  };

  const handleViewStats = () => {
    NavigationService.navigate("/stats");
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Image
            source={require("@/assets/images/giraffe.png")}
            style={styles.avatarImage}
          />
        </View>

        <CustomText variant="h2" weight="semibold" style={styles.nickname}>
          あなた
        </CustomText>

        <CustomText variant="body" color="secondary" style={styles.title}>
          Lv.5 上級者
        </CustomText>

        <CustomText variant="caption" color="tertiary">
          理工学部 3回生
        </CustomText>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <CustomText variant="h3" weight="bold" color="primary">
            450
          </CustomText>
          <CustomText variant="caption" color="secondary">
            経験値
          </CustomText>
        </View>

        <View style={styles.statCard}>
          <CustomText variant="h3" weight="bold" color="secondary">
            23
          </CustomText>
          <CustomText variant="caption" color="secondary">
            提出済み
          </CustomText>
        </View>

        <View style={styles.statCard}>
          <CustomText variant="h3" weight="bold" color="success">
            4
          </CustomText>
          <CustomText variant="caption" color="secondary">
            友達
          </CustomText>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.actionItem} onPress={handleEditProfile}>
          <Icon name="create" size={24} color={THEME.colors.text.primary} />
          <View style={styles.actionContent}>
            <CustomText variant="body" weight="medium">
              プロフィール編集
            </CustomText>
            <CustomText variant="caption" color="secondary">
              ニックネームや学科を変更
            </CustomText>
          </View>
          <Icon
            name="chevron-forward"
            size={20}
            color={THEME.colors.text.tertiary}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionItem} onPress={handleViewStats}>
          <Icon name="bar-chart" size={24} color={THEME.colors.text.primary} />
          <View style={styles.actionContent}>
            <CustomText variant="body" weight="medium">
              統計情報
            </CustomText>
            <CustomText variant="caption" color="secondary">
              提出率や活動履歴を確認
            </CustomText>
          </View>
          <Icon
            name="chevron-forward"
            size={20}
            color={THEME.colors.text.tertiary}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionItem}
          onPress={handleViewAchievements}
        >
          <Icon name="trophy" size={24} color={THEME.colors.text.primary} />
          <View style={styles.actionContent}>
            <CustomText variant="body" weight="medium">
              実績
            </CustomText>
            <CustomText variant="caption" color="secondary">
              獲得した称号やバッジ
            </CustomText>
          </View>
          <Icon
            name="chevron-forward"
            size={20}
            color={THEME.colors.text.tertiary}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionItem} onPress={handleSettings}>
          <Icon name="settings" size={24} color={THEME.colors.text.primary} />
          <View style={styles.actionContent}>
            <CustomText variant="body" weight="medium">
              設定
            </CustomText>
            <CustomText variant="caption" color="secondary">
              通知やプライバシー設定
            </CustomText>
          </View>
          <Icon
            name="chevron-forward"
            size={20}
            color={THEME.colors.text.tertiary}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.logoutContainer}>
        <Button
          title="ログアウト"
          onPress={() => {}}
          variant="outline"
          style={styles.logoutButton}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background.primary,
  },
  scrollContent: {
    backgroundColor: THEME.colors.background.secondary,
  },
  header: {
    alignItems: "center",
    paddingHorizontal: THEME.spacing.md,
    paddingTop: 2,
    paddingBottom: THEME.spacing.xs,
    backgroundColor: THEME.colors.background.primary,
  },
  avatarContainer: {
    marginBottom: THEME.spacing.md,
  },
  avatarImage: {
    width: 80,
    height: 80,
  },
  nickname: {
    marginBottom: THEME.spacing.xs,
  },
  title: {
    marginBottom: THEME.spacing.xs,
  },
  statsContainer: {
    flexDirection: "row",
    padding: THEME.spacing.md,
    paddingTop: 2,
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
  actionsContainer: {
    padding: THEME.spacing.lg,
  },
  actionItem: {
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
  logoutContainer: {
    padding: THEME.spacing.lg,
  },
  logoutButton: {
    borderColor: THEME.colors.error,
  },
});
