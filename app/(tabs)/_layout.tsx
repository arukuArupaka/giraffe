import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { THEME } from "../../src/shared/styles/theme";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: THEME.colors.primary[500],
        tabBarInactiveTintColor: THEME.colors.text.tertiary,
        tabBarStyle: {
          backgroundColor: THEME.colors.background.primary,
          borderTopColor: THEME.colors.border.primary,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: THEME.fontSize.xs,
          fontWeight: THEME.fontWeight.medium,
        },
        headerStyle: {
          backgroundColor: THEME.colors.background.primary,
        },
        headerTintColor: THEME.colors.text.primary,
        headerTitleStyle: {
          fontWeight: THEME.fontWeight.semibold,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "ホーム",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
          headerTitle: "タスク無双 🦒",
        }}
      />
      <Tabs.Screen
        name="assignments"
        options={{
          title: "課題",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="document-text" size={size} color={color} />
          ),
          headerTitle: "課題管理",
        }}
      />
      <Tabs.Screen
        name="friends"
        options={{
          title: "友達",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people" size={size} color={color} />
          ),
          headerTitle: "友達",
        }}
      />
      <Tabs.Screen
        name="ranking"
        options={{
          title: "ランキング",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="trophy" size={size} color={color} />
          ),
          headerTitle: "ランキング",
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "プロフィール",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
          headerTitle: "プロフィール",
        }}
      />
    </Tabs>
  );
}

