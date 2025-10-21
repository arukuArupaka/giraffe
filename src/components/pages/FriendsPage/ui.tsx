import { Button } from "@/src/components/atoms/Button";
import { UserCardMinimal } from "@/src/components/molecules/UserCardMinimal";
import React, { useState } from "react";
import {
  FlatList,
  ImageSourcePropType,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { THEME } from "../../../constants/theme";
import { NavigationService } from "../../../repositories/navigation";
import { Icon } from "../../atoms/Icon";
import { CustomText } from "../../atoms/Text";
import { getUserAvatar } from "@/src/constants/userAvatars";

interface Friend {
  id: string;
  nickname: string;
  level: number;
  title: string;
  department: string;
  grade: number;
  avatar?: string | ImageSourcePropType;
  recentActivity: string;
}

const mockFriends: Friend[] = [
  {
    id: "1",
    nickname: "こうき",
    level: 8,
    title: "伝説",
    department: "理工学部",
    grade: 3,
    avatar: getUserAvatar("1"),
    recentActivity: "データベース課題を提出",
  },
  {
    id: "2",
    nickname: "たいが",
    level: 7,
    title: "マスター",
    department: "理工学部",
    grade: 2,
    avatar: getUserAvatar("2"),
    recentActivity: "アルゴリズム課題を提出",
  },
  {
    id: "3",
    nickname: "堀ちゃん",
    level: 6,
    title: "達人",
    department: "理工学部",
    grade: 3,
    avatar: getUserAvatar("3"),
    recentActivity: "Web開発課題を提出",
  },
];

export const FriendsPageUI: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<
    "friends" | "requests" | "search"
  >("friends");

  const handleAddFriend = () => {
    NavigationService.navigate("/friend/search");
  };

  const handleFriendPress = (friendId: string) => {
    NavigationService.navigate("/friend/[id]", { id: friendId });
  };

  const renderFriendItem = ({ item }: { item: Friend }) => (
    <UserCardMinimal
      user={item}
      onPress={() => handleFriendPress(item.id)}
      showLevel={true}
      showDepartment={true}
    />
  );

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
        <CustomText variant="h2" weight="semibold">
          友達
        </CustomText>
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
            color={selectedTab === "friends" ? "inverse" : "secondary"}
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
            color={selectedTab === "requests" ? "inverse" : "secondary"}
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
            color={selectedTab === "search" ? "inverse" : "secondary"}
          >
            検索
          </CustomText>
        </TouchableOpacity>
      </View>

      {renderTabContent()}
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
    padding: THEME.spacing.lg,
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
