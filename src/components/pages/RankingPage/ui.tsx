import { getUserAvatar } from "@/src/constants/userAvatars";
import { DisplayRanking } from "@/src/models/Ranking/types";
import { useRanking } from "@/src/services/RankingSystem/context";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  ImageSourcePropType,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { THEME } from "../../../constants/theme";
import { Icon } from "../../atoms/Icon";
import { CustomText } from "../../atoms/Text";
import { UserProfileModal } from "../../organisms/UserProfileModal";

// UserProfileModal が要求する型に合わせたアダプター
interface ModalUser {
  id: string;
  nickname: string;
  level: number;
  title: string;
  university?: string;
  department?: string;
  departmentDetail?: string;
  grade?: number;
  hometown?: string;
  avatar?: ImageSourcePropType;
}

const toModalUser = (item: DisplayRanking): ModalUser => ({
  id: item.userId,
  nickname: item.nickname,
  level: item.level,
  title: item.title,
  university: item.university,
  department: item.department,
  departmentDetail: item.departmentDetail,
  grade: item.grade,
  hometown: item.hometown,
  avatar: item.avatarKey ? getUserAvatar(item.avatarKey) : undefined,
});

export const RankingPageUI: React.FC = () => {
  const { currentSemesterRankings, annualRankings } = useRanking();

  const [selectedPeriod, setSelectedPeriod] = useState<"current" | "all">(
    "current",
  );
  const [selectedUser, setSelectedUser] = useState<ModalUser | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  // タブに応じて表示するランキングリストを切り替える
  const rankingData =
    selectedPeriod === "current" ? currentSemesterRankings : annualRankings;

  const renderAvatar = (
    avatarKey: string | undefined,
    nickname: string,
    size: number = 48,
  ) => {
    const avatarSource: ImageSourcePropType | undefined = avatarKey
      ? getUserAvatar(avatarKey)
      : undefined;
    const dimensionStyle = {
      width: size,
      height: size,
      borderRadius: size / 2,
    };

    if (avatarSource) {
      return (
        <Image source={avatarSource} style={[styles.avatar, dimensionStyle]} />
      );
    }

    return (
      <View style={[styles.avatarPlaceholder, dimensionStyle]}>
        <CustomText variant={size > 48 ? "h2" : "h3"} color="inverse">
          {nickname.charAt(0).toUpperCase()}
        </CustomText>
      </View>
    );
  };

  const handleUserPress = (item: DisplayRanking) => {
    setSelectedUser(toModalUser(item));
    setModalVisible(true);
  };

  const renderRankingItem = ({ item }: { item: DisplayRanking }) => {
    const isCurrentUser = item.nickname === "あなた";

    return (
      <TouchableOpacity
        style={[styles.rankingCard, isCurrentUser && styles.currentUserCard]}
        onPress={() => handleUserPress(item)}
        activeOpacity={0.7}
      >
        <View style={styles.rankContainer}>
          {item.rank <= 3 ? (
            <Icon
              name={
                item.rank === 1
                  ? "trophy"
                  : item.rank === 2
                    ? "medal"
                    : "ribbon"
              }
              size={28}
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

        <View style={styles.userSection}>
          {renderAvatar(item.avatarKey, item.nickname)}
          <View style={styles.userInfo}>
            <CustomText variant="body" weight="medium">
              {item.nickname}
            </CustomText>
            <CustomText variant="caption" color="secondary">
              Lv.{item.level} {item.title}
            </CustomText>
          </View>
        </View>

        <View style={styles.statsSection}>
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
              {item.submissionCount}
            </CustomText>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.periodTabContainer}>
        <TouchableOpacity
          style={[
            styles.periodTabButton,
            selectedPeriod === "current" && styles.activePeriodTab,
          ]}
          onPress={() => setSelectedPeriod("current")}
        >
          <CustomText
            variant="body"
            color={selectedPeriod === "current" ? "primary" : "secondary"}
          >
            今期
          </CustomText>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.periodTabButton,
            selectedPeriod === "all" && styles.activePeriodTab,
          ]}
          onPress={() => setSelectedPeriod("all")}
        >
          <CustomText
            variant="body"
            color={selectedPeriod === "all" ? "primary" : "secondary"}
          >
            通年
          </CustomText>
        </TouchableOpacity>
      </View>

      <FlatList
        data={rankingData}
        renderItem={renderRankingItem}
        keyExtractor={(item) => item.userId}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      <UserProfileModal
        visible={modalVisible}
        user={selectedUser}
        onClose={() => setModalVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background.primary,
  },
  periodTabContainer: {
    flexDirection: "row",
    backgroundColor: THEME.colors.background.primary,
    paddingHorizontal: THEME.spacing.lg,
  },
  periodTabButton: {
    flex: 1,
    paddingVertical: THEME.spacing.md,
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  activePeriodTab: {
    borderBottomColor: THEME.colors.primary[500],
  },
  listContainer: {
    padding: THEME.spacing.md,
    paddingTop: 0,
  },
  rankingCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#222",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#fff",
    padding: THEME.spacing.md,
    marginBottom: THEME.spacing.md,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  currentUserCard: {
    backgroundColor: "#1a3a52",
    borderColor: THEME.colors.primary[400],
    borderWidth: 3,
  },
  rankContainer: {
    width: 40,
    alignItems: "center",
    marginRight: THEME.spacing.md,
  },
  rankNumber: {
    color: "#FFD700",
  },
  userSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: THEME.spacing.md,
    borderWidth: 3,
    borderColor: "#ddd",
    backgroundColor: "#ffffff",
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: THEME.colors.primary[500],
    alignItems: "center",
    justifyContent: "center",
    marginRight: THEME.spacing.md,
    borderWidth: 3,
    borderColor: "#ddd",
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    marginBottom: 2,
  },
  userTitle: {
    color: THEME.colors.text.secondary,
  },
  statsSection: {
    flexDirection: "row",
    gap: THEME.spacing.lg,
  },
  statItem: {
    alignItems: "center",
  },
  statLabel: {
    color: THEME.colors.text.secondary,
  },
  statValue: {},
});
