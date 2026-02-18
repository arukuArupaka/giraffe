import React from "react";
import { Dimensions, StyleSheet, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { THEME } from "../../../constants/theme";
import { Icon } from "../../atoms/Icon";
import { CustomText } from "../../atoms/Text";

interface FooterNavProps {
  activeTab: string;
  onTabPress: (tab: string) => void;
  onSearchPress?: () => void;
}

interface TabItem {
  id: string;
  label: string;
  icon: keyof typeof import("@expo/vector-icons").Ionicons.glyphMap;
}

const tabs: TabItem[] = [
  { id: "assignments", label: "課題", icon: "document-text" },
  { id: "friends", label: "友達", icon: "people" },
  { id: "ranking", label: "順位", icon: "trophy" },
  { id: "profile", label: "プロフ", icon: "person" },
];

export const FooterNav: React.FC<FooterNavProps> = ({
  activeTab,
  onTabPress,
  onSearchPress,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, THEME.spacing.md) },
      ]}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <TouchableOpacity
            key={tab.id}
            style={styles.tab}
            onPress={() => onTabPress(tab.id)}
            activeOpacity={0.7}
          >
            <Icon
              name={tab.icon}
              size={24}
              color={
                isActive
                  ? THEME.colors.primary[500]
                  : THEME.colors.text.tertiary
              }
            />
            <CustomText
              variant="caption"
              color={isActive ? "primary" : "tertiary"}
              style={StyleSheet.flatten([
                styles.tabLabel,
                isActive && styles.activeTabLabel,
              ])}
            >
              {tab.label}
            </CustomText>
          </TouchableOpacity>
        );
      })}
      {activeTab === "friends" && (
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="友達検索"
          onPress={onSearchPress}
          activeOpacity={0.8}
          style={styles.searchFab}
        >
          <Icon name="search" size={22} color="#ffffff" />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: THEME.colors.background.secondary,
    borderTopWidth: Dimensions.get("window").width >= 758 ? 0 : 1, ///要確認
    borderTopColor: THEME.colors.border.primary,
    position: "relative",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: THEME.spacing.sm,
    paddingHorizontal: THEME.spacing.md,
  },
  tabLabel: {
    marginTop: THEME.spacing.xs,
  },
  activeTabLabel: {
    color: THEME.colors.primary[500],
    fontWeight: THEME.fontWeight.medium,
  },
  searchFab: {
    position: "absolute",
    right: THEME.spacing.md,
    top: -70,
    width: 50,
    height: 50,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#82ABFC",
    borderWidth: 2,
    borderColor: "#BED4FF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
});
