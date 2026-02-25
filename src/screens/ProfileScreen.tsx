import { NavigationProp, useNavigation } from "@react-navigation/native";
import React, { useMemo } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  ACHIEVEMENTS,
  getCurrentTitle,
  isUnlocked,
} from "../utils/achievements";

type RootStackParamList = {
  Achievement: undefined;
};

// ---------- モックデータ（将来 Supabase に差し替え） ----------
const MOCK_USER_LEVEL = 18;
// ------------------------------------------------------------

const ProfileScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const currentLevel = MOCK_USER_LEVEL;
  const currentTitle = useMemo(
    () => getCurrentTitle(currentLevel),
    [currentLevel],
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* ── 既存のプロフィール情報表示部分 ── */}

      {/* ══ 実績セクション ══════════════════════════════════ */}
      <TouchableOpacity
        style={styles.achievementSection}
        activeOpacity={0.8}
        onPress={() => navigation.navigate("Achievement")}
      >
        {/* セクションヘッダー */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🏆 実績・称号</Text>
          <Text style={styles.sectionArrow}>›</Text>
        </View>

        {/* 現在の称号 */}
        <View style={styles.currentTitleRow}>
          <View style={styles.titleIconWrapper}>
            <Text style={styles.titleIcon}>{currentTitle.icon}</Text>
          </View>
          <View>
            <Text style={styles.currentTitleLabel}>現在の称号</Text>
            <Text style={styles.currentTitleText}>{currentTitle.title}</Text>
            <Text style={styles.currentLevelText}>Lv.{currentLevel}</Text>
          </View>
          <View style={styles.nowBadge}>
            <Text style={styles.nowBadgeText}>NOW</Text>
          </View>
        </View>

        {/* 解禁済みバッジ一覧（タップで実績画面へ） */}
        <Text style={styles.badgeListLabel}>獲得した称号</Text>
        <View style={styles.badgeRow}>
          {ACHIEVEMENTS.map((a) => {
            const unlocked = isUnlocked(a, currentLevel);
            return (
              <View
                key={a.id}
                style={[styles.badgeItem, !unlocked && styles.badgeItemLocked]}
              >
                <Text style={styles.badgeEmoji}>
                  {unlocked ? a.icon : "🔒"}
                </Text>
                <Text
                  style={[
                    styles.badgeLabel,
                    !unlocked && styles.badgeLabelLocked,
                  ]}
                >
                  {unlocked ? a.title : "？？？"}
                </Text>
              </View>
            );
          })}
        </View>

        <Text style={styles.tapHint}>タップして詳細を見る</Text>
      </TouchableOpacity>
      {/* ══════════════════════════════════════════════════════ */}
    </ScrollView>
  );
};

const COLORS = {
  primary: "#4A7C59",
  surface: "#FFFFFF",
  locked: "#B0B0B0",
  lockedBg: "#ECECEC",
  text: "#2D2D2D",
  textSub: "#7A7A7A",
  bg: "#F5F5F0",
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    backgroundColor: COLORS.bg,
    paddingVertical: 24,
  },

  // ── 実績セクション ──
  achievementSection: {
    width: "90%",
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    marginTop: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: COLORS.text },
  sectionArrow: { fontSize: 22, color: COLORS.primary, fontWeight: "600" },

  // 現在の称号
  currentTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    backgroundColor: "#EAF3EE",
    borderRadius: 12,
    padding: 12,
  },
  titleIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  titleIcon: { fontSize: 24 },
  currentTitleLabel: { fontSize: 11, color: COLORS.textSub },
  currentTitleText: { fontSize: 20, fontWeight: "800", color: COLORS.primary },
  currentLevelText: { fontSize: 12, color: COLORS.textSub, marginTop: 2 },
  nowBadge: {
    marginLeft: "auto",
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  nowBadgeText: { fontSize: 11, color: "#FFF", fontWeight: "700" },

  // バッジ一覧
  badgeListLabel: {
    fontSize: 12,
    color: COLORS.textSub,
    marginBottom: 10,
    fontWeight: "600",
  },
  badgeRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  badgeItem: {
    alignItems: "center",
    backgroundColor: "#EAF3EE",
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 10,
    minWidth: 60,
  },
  badgeItemLocked: { backgroundColor: COLORS.lockedBg },
  badgeEmoji: { fontSize: 22, marginBottom: 4 },
  badgeLabel: { fontSize: 10, fontWeight: "600", color: COLORS.primary },
  badgeLabelLocked: { color: COLORS.locked },

  // タップヒント
  tapHint: {
    textAlign: "center",
    fontSize: 11,
    color: COLORS.textSub,
    marginTop: 14,
  },
});

export default ProfileScreen;
