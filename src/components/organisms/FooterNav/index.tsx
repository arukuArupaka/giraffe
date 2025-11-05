import React from "react";
import { Dimensions, StyleSheet, TouchableOpacity, View } from "react-native";
import { THEME } from "../../../constants/theme";
import { Icon } from "../../atoms/Icon";
import { CustomText } from "../../atoms/Text";

interface FooterNavProps {
  activeTab: string;
  onTabPress: (tab: string) => void;
}

interface TabItem {
  id: string;
  label: string;
  icon: keyof typeof import("@expo/vector-icons").Ionicons.glyphMap;
}

const tabs: TabItem[] = [
  { id: "home", label: "ホーム", icon: "home" },
  { id: "assignments", label: "課題", icon: "document-text" },
  { id: "friends", label: "友達", icon: "people" },
  { id: "ranking", label: "順位", icon: "trophy" },
  { id: "profile", label: "プロフィール", icon: "person" },
];

export const FooterNav: React.FC<FooterNavProps> = ({
  activeTab,
  onTabPress,
}) => {
  return (
    <View style={styles.container}>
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
                tab.id === "profile" && styles.profileLabel,
              ])}
            >
              {tab.label}
            </CustomText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: THEME.colors.background.secondary,
    borderTopWidth: Dimensions.get("window").width >= 758 ? 0 : 1, ///要確認
    borderTopColor: THEME.colors.border.primary,
    paddingBottom: THEME.spacing.md,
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
  profileLabel: {
    fontSize: THEME.fontSize.xxs,
    fontWeight: THEME.fontWeight.semibold,
  },
  activeTabLabel: {
    color: THEME.colors.primary[500],
    fontWeight: THEME.fontWeight.medium,
  },
});
