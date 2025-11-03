import React from "react";
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { THEME } from "../../../constants/theme";
import { NavigationService } from "../../../repositories/navigation";
import { Icon } from "../../atoms/Icon";
import { CustomText } from "../../atoms/Text";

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
      {/* ステータスカード */}
      <View style={styles.statusCard}>
        <Image
          source={require("../../../../assets/images/giraffe.png")} // ←ここを自分の画像パスに変更
          style={styles.avatar}
        />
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

      {/* クイックアクション (変更なし) */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.actionCard} onPress={handleAddAssignment}>
          <Icon name="add-circle" size={32} color={THEME.colors.primary[500]} />
          <View style={styles.actionContent}>
            <CustomText variant="body" weight="medium">
              課題を追加
            </CustomText>
            <CustomText variant="caption" color="secondary">
              新しい課題を登録
            </CustomText>
          </View>
          <Icon name="chevron-forward" size={20} color={THEME.colors.text.tertiary} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard} onPress={handleViewAssignments}>
          <Icon name="document-text" size={32} color={THEME.colors.secondary[500]} />
          <View style={styles.actionContent}>
            <CustomText variant="body" weight="medium">
              課題一覧
            </CustomText>
            <CustomText variant="caption" color="secondary">
              すべての課題を確認
            </CustomText>
          </View>
          <Icon name="chevron-forward" size={20} color={THEME.colors.text.tertiary} />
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
          <Icon name="chevron-forward" size={20} color={THEME.colors.text.tertiary} />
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
          <Icon name="chevron-forward" size={20} color={THEME.colors.text.tertiary} />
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
  /** ステータスカード */
  statusCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#222", // 黒背景
    borderRadius: 16, // ★ 変更: 角丸を大きく
    borderWidth: 3, // ★ 変更: 枠線を太く
    borderColor: "#fff", // 白い枠線
    padding: 12, // ★ 変更: パディングを縮小
    margin: 16,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
    alignSelf: "center", // 中央寄せ
  },
  avatar: {
    width: 60,
    height: 60,
    resizeMode: "contain",
    marginRight: 12, // ★ 変更: テキストとの隙間を縮小
  },
  statusTextContainer: {
    // flex: 1 はなし (コンテンツ幅に合わせる)
  },
  nameText: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 2, // ★ 変更: 隙間を縮小
  },
  statusText: {
    color: "#fff",
    fontSize: 14,
    marginBottom: 2, // 隙間
  },
  submittedText: {
    color: "#fff",
    fontSize: 14,
  },
  greenText: {
    color: "#23c02f", // ★ 変更: 参考画像に近い緑色
  },

  /** クイックアクション以下は従来通り */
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