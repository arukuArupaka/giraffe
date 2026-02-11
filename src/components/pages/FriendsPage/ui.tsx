import { Button } from "@/src/components/atoms/Button";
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
import { NavigationService } from "../../../repositories/navigation";
import { Icon } from "../../atoms/Icon";
import { CustomText } from "../../atoms/Text";
import { UserProfileModal } from "../../organisms/UserProfileModal";

interface Friend {
  id: string;
  nickname: string;
  level: number;
  title: string;
  university?: string;
  department: string;
  departmentDetail?: string;
  grade: number;
  hometown?: string;
  avatar?: string | ImageSourcePropType;
  recentActivity: string;
}

const mockFriends: Friend[] = [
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
    avatar: getUserAvatar("1"),
    recentActivity: "データベース課題を提出",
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
    avatar: getUserAvatar("2"),
    recentActivity: "アルゴリズム課題を提出",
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
    avatar: getUserAvatar("3"),
    recentActivity: "Web開発課題を提出",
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

export const FriendsPageUI: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<
    "friends" | "requests" | "search"
  >("friends");
  const [selectedFriend, setSelectedFriend] = useState<Friend | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleAddFriend = () => {
    NavigationService.navigate("/friend/search");
  };

  const handleFriendPress = (friend: Friend) => {
    setSelectedFriend(friend);
    setModalVisible(true);
  };

  const renderFriendItem = ({ item }: { item: Friend }) => {
    const avatarSource = resolveAvatarSource(item.avatar);

    return (
      <TouchableOpacity
        style={styles.friendCard}
        onPress={() => handleFriendPress(item)}
        activeOpacity={0.7}
      >
        <View style={styles.avatarContainer}>
          {avatarSource ? (
            <Image source={avatarSource} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <CustomText variant="h3" color="inverse">
                {item.nickname.charAt(0).toUpperCase()}
              </CustomText>
            </View>
          )}
        </View>

        <View style={styles.friendInfo}>
          <CustomText variant="body" weight="medium" style={styles.friendName}>
            {item.nickname}
          </CustomText>
          <CustomText variant="caption" style={styles.friendLevel}>
            Lv.{item.level} {item.title}
          </CustomText>
          <CustomText variant="caption" style={styles.friendDepartment}>
            {item.department} {item.grade}回生
          </CustomText>
        </View>

        <Icon name="chevron-forward" size={20} color="#999" />
      </TouchableOpacity>
    );
  };

  const renderTabContent = () => {
    switch (selectedTab) {
      case "friends":
        return (
          <FlatList
            data={mockFriends}
            renderItem={renderFriendItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          />
        );
      case "requests":
        return (
          <View style={styles.emptyState}>
            <Icon
              name="person-add"
              size={48}
              color={THEME.colors.text.tertiary}
            />
            <CustomText
              variant="body"
              color="secondary"
              style={styles.emptyText}
            >
              友達リクエストはありません
            </CustomText>
          </View>
        );
      case "search":
        return (
          <View style={styles.emptyState}>
            <Icon name="search" size={48} color={THEME.colors.text.tertiary} />
            <CustomText
              variant="body"
              color="secondary"
              style={styles.emptyText}
            >
              友達を検索して追加しましょう
            </CustomText>
            <Button
              title="友達を検索"
              onPress={handleAddFriend}
              style={styles.searchButton}
            />
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Button
          title="追加"
          onPress={handleAddFriend}
          size="sm"
          style={styles.addButton}
        />
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.tabButton,
            selectedTab === "friends" && styles.activeTab,
          ]}
          onPress={() => setSelectedTab("friends")}
        >
          <CustomText
            variant="body"
            color={selectedTab === "friends" ? "primary" : "secondary"}
          >
            友達 ({mockFriends.length})
          </CustomText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabButton,
            selectedTab === "requests" && styles.activeTab,
          ]}
          onPress={() => setSelectedTab("requests")}
        >
          <CustomText
            variant="body"
            color={selectedTab === "requests" ? "primary" : "secondary"}
          >
            リクエスト (0)
          </CustomText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabButton,
            selectedTab === "search" && styles.activeTab,
          ]}
          onPress={() => setSelectedTab("search")}
        >
          <CustomText
            variant="body"
            color={selectedTab === "search" ? "primary" : "secondary"}
          >
            検索
          </CustomText>
        </TouchableOpacity>
      </View>

      {renderTabContent()}

      <UserProfileModal
        visible={modalVisible}
        user={selectedFriend}
        onClose={() => setModalVisible(false)}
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
    paddingTop: 0,
    paddingBottom: 10,
    paddingHorizontal: THEME.spacing.lg,
    backgroundColor: THEME.colors.background.primary,
  },
  addButton: {
    paddingHorizontal: THEME.spacing.md,
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: THEME.colors.background.primary,
    paddingHorizontal: THEME.spacing.lg,
  },
  tabButton: {
    flex: 1,
    paddingVertical: THEME.spacing.md,
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  activeTab: {
    borderBottomColor: THEME.colors.primary[500],
  },
  listContainer: {
    padding: THEME.spacing.lg,
  },
  friendCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.background.primary,
    borderRadius: THEME.borderRadius.lg,
    padding: THEME.spacing.md,
    marginBottom: THEME.spacing.sm,
    ...THEME.shadows.sm,
  },
  avatarContainer: {
    marginRight: THEME.spacing.md,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  avatarPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: THEME.colors.primary[500],
    alignItems: "center",
    justifyContent: "center",
  },
  friendInfo: {
    flex: 1,
  },
  friendName: {
    marginBottom: 2,
  },
  friendLevel: {
    color: THEME.colors.text.secondary,
    marginBottom: 2,
  },
  friendDepartment: {
    color: THEME.colors.text.secondary,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: THEME.spacing.xl,
  },
  emptyText: {
    marginTop: THEME.spacing.md,
    marginBottom: THEME.spacing.lg,
    textAlign: "center",
  },
  searchButton: {
    marginTop: THEME.spacing.md,
  },
});
