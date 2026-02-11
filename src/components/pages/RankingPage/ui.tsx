import { getUserAvatar } from "@/src/constants/userAvatars";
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

interface RankingUser {
  id: string;
  nickname: string;
  level: number;
  title: string;
  university?: string;
  department?: string;
  departmentDetail?: string;
  grade?: number;
  hometown?: string;
  experience: number;
  submittedAssignments: number;
  rank: number;
  avatar?: string | ImageSourcePropType;
}

const mockRanking: RankingUser[] = [
  {
    id: "1",
    nickname: "こうき",
    level: 8,
    title: "伝説",
    university: "立命館大学",
    department: "理工学部",
    departmentDetail: "情報理工学科",
    grade: 3,
    hometown: "大阪府",
    experience: 750,
    submittedAssignments: 45,
    rank: 1,
    avatar: getUserAvatar("1"),
  },
  {
    id: "2",
    nickname: "たいが",
    level: 7,
    title: "マスター",
    university: "立命館大学",
    department: "理工学部",
    departmentDetail: "電子情報工学科",
    grade: 2,
    hometown: "京都府",
    experience: 650,
    submittedAssignments: 38,
    rank: 2,
    avatar: getUserAvatar("2"),
  },
  {
    id: "3",
    nickname: "堀ちゃん",
    level: 6,
    title: "達人",
    university: "立命館大学",
    department: "理工学部",
    departmentDetail: "機械工学科",
    grade: 3,
    hometown: "兵庫県",
    experience: 580,
    submittedAssignments: 32,
    rank: 3,
    avatar: getUserAvatar("3"),
  },
  {
    id: "4",
    nickname: "あなた",
    level: 5,
    title: "上級者",
    university: "立命館大学",
    department: "理工学部",
    departmentDetail: "情報理工学科",
    grade: 3,
    hometown: "滋賀県",
    experience: 450,
    submittedAssignments: 23,
    rank: 4,
    avatar: getUserAvatar("4"),
  },
];

const resolveAvatarSource = (
  avatar?: string | ImageSourcePropType,
): ImageSourcePropType | undefined => {
  if (!avatar) {
    return undefined;
  }

  return typeof avatar === "string" ? { uri: avatar } : avatar;
};

const renderAvatar = (
  avatar: string | ImageSourcePropType | undefined,
  nickname: string,
  size: number = 48,
) => {
  const avatarSource = resolveAvatarSource(avatar);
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

export const RankingPageUI: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<"current" | "all">(
    "current",
  );
  const [selectedUser, setSelectedUser] = useState<RankingUser | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleUserPress = (user: RankingUser) => {
    setSelectedUser(user);
    setModalVisible(true);
  };

  const renderRankingItem = ({ item }: { item: RankingUser }) => {
    const avatarSource = resolveAvatarSource(item.avatar);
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
          {avatarSource ? (
            <Image source={avatarSource} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <CustomText variant="h3" color="inverse">
                {item.nickname.charAt(0).toUpperCase()}
              </CustomText>
            </View>
          )}
          <View style={styles.userInfo}>
            <CustomText variant="body" weight="medium" style={styles.userName}>
              {item.nickname}
            </CustomText>
            <CustomText variant="caption" style={styles.userTitle}>
              Lv.{item.level} {item.title}
            </CustomText>
          </View>
        </View>

        <View style={styles.statsSection}>
          <View style={styles.statItem}>
            <CustomText variant="caption" style={styles.statLabel}>
              経験値
            </CustomText>
            <CustomText variant="body" weight="medium" style={styles.statValue}>
              {item.experience}
            </CustomText>
          </View>
          <View style={styles.statItem}>
            <CustomText variant="caption" style={styles.statLabel}>
              提出数
            </CustomText>
            <CustomText variant="body" weight="medium" style={styles.statValue}>
              {item.submittedAssignments}
            </CustomText>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const currentUser = mockRanking.find((user) => user.nickname === "あなた");

  return (
    <View style={styles.container}>
      <View style={styles.header}>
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
              通年
            </CustomText>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={mockRanking}
        renderItem={renderRankingItem}
        keyExtractor={(item) => item.id}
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
  header: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 0,
    paddingHorizontal: THEME.spacing.lg,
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
  listContainer: {
    padding: THEME.spacing.md,
    paddingTop: 0,
  },
  rankingCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.background.primary,
    padding: THEME.spacing.md + 4,
    borderRadius: 16,
    marginBottom: THEME.spacing.md,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
    borderWidth: 1,
    borderColor: THEME.colors.border.primary,
  },
  currentUserCard: {
    backgroundColor: THEME.colors.primary[50],
    borderWidth: 2,
    borderColor: THEME.colors.primary[400],
  },
  rankContainer: {
    width: 40,
    alignItems: "center",
    marginRight: THEME.spacing.md,
  },
  rankNumber: {
    color: THEME.colors.text.secondary,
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
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: THEME.colors.primary[500],
    alignItems: "center",
    justifyContent: "center",
    marginRight: THEME.spacing.md,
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
