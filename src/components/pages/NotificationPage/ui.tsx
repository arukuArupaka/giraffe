import { Icon } from "@/src/components/atoms/Icon";
import { CustomText } from "@/src/components/atoms/Text";
import { NotificationCard } from "@/src/components/molecules/NotificationCard";
import { THEME } from "@/src/constants/theme";
import { AppNotification } from "@/src/models/Notification/types";
import {
  getNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "@/src/services/NotificationSystem/notifications";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  ListRenderItemInfo,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// ---------------------------------------------------------------------------
// セクション区切り用ヘルパー
// ---------------------------------------------------------------------------
const isSameDay = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const getSectionLabel = (isoString: string): string => {
  const date = new Date(isoString);
  const now = new Date();
  if (isSameDay(date, now)) return "今日";
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (isSameDay(date, yesterday)) return "昨日";
  const diffDay = Math.floor(
    (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24),
  );
  if (diffDay < 7) return "今週";
  return "それ以前";
};

// ---------------------------------------------------------------------------
// リストに差し込むアイテム型（通知 or セクションヘッダー）
// ---------------------------------------------------------------------------
type ListItem =
  | { kind: "header"; label: string; key: string }
  | { kind: "notification"; data: AppNotification; key: string };

const buildListItems = (notifications: AppNotification[]): ListItem[] => {
  const items: ListItem[] = [];
  let lastSection = "";

  for (const n of notifications) {
    const section = getSectionLabel(n.createdAt);
    if (section !== lastSection) {
      items.push({ kind: "header", label: section, key: `header-${section}` });
      lastSection = section;
    }
    items.push({ kind: "notification", data: n, key: n.id });
  }
  return items;
};

// ---------------------------------------------------------------------------
// 空状態
// ---------------------------------------------------------------------------
const EmptyState: React.FC = () => (
  <View style={styles.emptyContainer}>
    <Icon
      name="notifications-off-outline"
      size={56}
      color={THEME.colors.gray[300]}
    />
    <CustomText
      variant="body"
      color="tertiary"
      align="center"
      style={styles.emptyText}
    >
      通知はありません
    </CustomText>
  </View>
);

// ---------------------------------------------------------------------------
// メインコンポーネント
// ---------------------------------------------------------------------------
export const NotificationPageUI: React.FC = () => {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 通知をロード
  // 将来: getNotifications(userId) で Supabase からフェッチ
  useEffect(() => {
    let mounted = true;
    (async () => {
      const data = await getNotifications();
      if (mounted) {
        setNotifications(data);
        setIsLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // 未読件数
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  // 通知タップ → 既読にしてリストを更新
  const handleNotificationPress = useCallback(
    async (notification: AppNotification) => {
      if (!notification.isRead) {
        await markNotificationAsRead(notification.id);
        setNotifications((prev) =>
          prev.map((n) =>
            n.id === notification.id ? { ...n, isRead: true } : n,
          ),
        );
      }
    },
    [],
  );

  // 全件既読
  const handleMarkAllRead = useCallback(async () => {
    await markAllNotificationsAsRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  }, []);

  // FlatList 用データ
  const listItems = buildListItems(notifications);

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<ListItem>) => {
      if (item.kind === "header") {
        return (
          <View style={styles.sectionHeader}>
            <CustomText variant="caption" color="tertiary" weight="medium">
              {item.label}
            </CustomText>
          </View>
        );
      }
      return (
        <NotificationCard
          notification={item.data}
          onPress={handleNotificationPress}
        />
      );
    },
    [handleNotificationPress],
  );

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      {/* ─── ヘッダー ─── */}
      <View style={styles.header}>
        {/* 左スペーサー（全既読ボタンと対称させてタイトルを視覚的中央に揃える） */}
        <View style={styles.headerSide} />

        {/* タイトル + 未読バッジ */}
        <View style={styles.headerCenter}>
          <CustomText variant="h3" weight="semibold">
            お知らせ
          </CustomText>
          {unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <CustomText
                variant="caption"
                color="inverse"
                weight="semibold"
                style={styles.unreadBadgeText}
              >
                {unreadCount > 99 ? "99+" : unreadCount}
              </CustomText>
            </View>
          )}
        </View>

        {/* 全既読ボタン */}
        <TouchableOpacity
          style={styles.headerSide}
          onPress={handleMarkAllRead}
          disabled={unreadCount === 0}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Icon
            name="checkmark-done-outline"
            size={22}
            color={
              unreadCount > 0
                ? THEME.colors.primary[500]
                : THEME.colors.gray[300]
            }
          />
        </TouchableOpacity>
      </View>

      {/* ─── 通知リスト ─── */}
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={THEME.colors.primary[500]} />
        </View>
      ) : (
        <FlatList
          data={listItems}
          keyExtractor={(item) => item.key}
          renderItem={renderItem}
          contentContainerStyle={
            listItems.length === 0
              ? styles.listContentEmpty
              : styles.listContent
          }
          ListEmptyComponent={<EmptyState />}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

// ---------------------------------------------------------------------------
// スタイル
// ---------------------------------------------------------------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background.secondary,
  },

  // ── ヘッダー ──
  header: {
    flexDirection: "row",
    alignItems: "center",
    height: 56,
    paddingHorizontal: THEME.spacing.md,
    backgroundColor: THEME.colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border.primary,
  },
  headerSide: {
    width: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  headerCenter: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: THEME.spacing.xs,
  },
  unreadBadge: {
    backgroundColor: THEME.colors.primary[500],
    borderRadius: THEME.borderRadius.full,
    minWidth: 20,
    height: 20,
    paddingHorizontal: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  unreadBadgeText: {
    fontSize: 11,
    lineHeight: 14,
  },

  // ── リスト ──
  listContent: {
    paddingTop: THEME.spacing.sm,
    paddingBottom: THEME.spacing.xl,
  },
  listContentEmpty: {
    flex: 1,
  },
  sectionHeader: {
    paddingHorizontal: THEME.spacing.lg,
    paddingTop: THEME.spacing.md,
    paddingBottom: THEME.spacing.xs,
  },

  // ── ローディング ──
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  // ── 空状態 ──
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: THEME.spacing.md,
    paddingBottom: THEME.spacing.xxl,
  },
  emptyText: {
    marginTop: THEME.spacing.sm,
  },
});
