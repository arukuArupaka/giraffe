import { Icon } from "@/src/components/atoms/Icon";
import { CustomText } from "@/src/components/atoms/Text";
import { THEME } from "@/src/constants/theme";
import {
  AppNotification,
  NotificationType,
} from "@/src/models/Notification/types";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

// ---------------------------------------------------------------------------
// 通知タイプ別の表示設定
// ---------------------------------------------------------------------------
const TYPE_CONFIG: Record<
  NotificationType,
  {
    icon: React.ComponentProps<typeof Icon>["name"];
    iconColor: string;
    iconBg: string;
  }
> = {
  deadline: {
    icon: "alarm-outline",
    iconColor: THEME.colors.primary[500],
    iconBg: THEME.colors.primary[100],
  },
  reminder: {
    icon: "notifications-outline",
    iconColor: THEME.colors.secondary[600],
    iconBg: THEME.colors.secondary[100],
  },
  system: {
    icon: "information-circle-outline",
    iconColor: THEME.colors.info,
    iconBg: "#eff6ff",
  },
};

// ---------------------------------------------------------------------------
// 日時フォーマット
// ---------------------------------------------------------------------------
export const formatNotificationTime = (isoString: string): string => {
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / (1000 * 60));
  const diffHour = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDay = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMin < 1) return "たった今";
  if (diffMin < 60) return `${diffMin}分前`;
  if (diffHour < 24) return `${diffHour}時間前`;
  if (diffDay < 7) return `${diffDay}日前`;

  const sameYear = date.getFullYear() === now.getFullYear();
  if (sameYear) {
    return `${date.getMonth() + 1}/${date.getDate()}`;
  }
  return `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`;
};

// ---------------------------------------------------------------------------
// NotificationCard コンポーネント
// ---------------------------------------------------------------------------
interface NotificationCardProps {
  notification: AppNotification;
  onPress?: (notification: AppNotification) => void;
}

export const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
  onPress,
}) => {
  const config = TYPE_CONFIG[notification.type];
  const timeLabel = formatNotificationTime(notification.createdAt);
  const isUnread = !notification.isRead;

  return (
    <TouchableOpacity
      style={[styles.card, isUnread && styles.cardUnread]}
      onPress={() => onPress?.(notification)}
      activeOpacity={0.7}
    >
      {/* 未読インジケーター（左ボーダー） */}
      {isUnread && <View style={styles.unreadBar} />}

      {/* アイコン */}
      <View style={[styles.iconContainer, { backgroundColor: config.iconBg }]}>
        <Icon name={config.icon} size={22} color={config.iconColor} />
      </View>

      {/* テキスト本文 */}
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <CustomText
            variant="label"
            weight={isUnread ? "semibold" : "normal"}
            style={styles.titleText}
            numberOfLines={1}
          >
            {notification.title}
          </CustomText>
          <CustomText variant="caption" color="tertiary" style={styles.time}>
            {timeLabel}
          </CustomText>
        </View>

        <CustomText
          variant="caption"
          color="secondary"
          numberOfLines={2}
          style={styles.message}
        >
          {notification.message}
        </CustomText>
      </View>

      {/* 未読ドット */}
      {isUnread && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.background.primary,
    borderRadius: THEME.borderRadius.lg,
    padding: THEME.spacing.md,
    marginHorizontal: THEME.spacing.md,
    marginVertical: THEME.spacing.xs,
    ...THEME.shadows.sm,
    // 未読バーのために overflow:visible のまま
    overflow: "visible",
  },
  cardUnread: {
    backgroundColor: THEME.colors.primary[50],
  },
  unreadBar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    borderTopLeftRadius: THEME.borderRadius.lg,
    borderBottomLeftRadius: THEME.borderRadius.lg,
    backgroundColor: THEME.colors.primary[500],
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: THEME.borderRadius.full,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: THEME.spacing.xs,
    flexShrink: 0,
  },
  body: {
    flex: 1,
    marginLeft: THEME.spacing.sm,
    marginRight: THEME.spacing.xs,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 2,
  },
  titleText: {
    flex: 1,
    marginRight: THEME.spacing.sm,
  },
  time: {
    flexShrink: 0,
  },
  message: {
    lineHeight: 18,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: THEME.colors.primary[500],
    flexShrink: 0,
    marginLeft: THEME.spacing.xs,
  },
});
