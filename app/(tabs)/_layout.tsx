import { Slot, usePathname, useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import { AppState, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { FooterNav } from "@/src/components/organisms/FooterNav";

export default function TabsLayout() {
  const router = useRouter();
  const pathname = usePathname();
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (nextAppState) => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === "active"
      )
        appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, []);

  const handleTabPress = (tabId: string) => {
    switch (tabId) {
      case "assignments":
        router.push("/assignments");
        break;
      case "friends":
        router.push("/friends");
        break;
      case "ranking":
        router.push("/ranking");
        break;
      case "profile":
        router.push("/profile");
        break;
      case "return":
        router.back();
        break;
      default:
        console.warn("Unknown tab ID:", tabId);
    }
  };

  const handleSearchPress = () => {
    // 検索画面へ遷移
    router.push("/friend/search");
  };

  let activeTab = "assignments";
  if (pathname.startsWith("/friends")) activeTab = "friends";
  if (pathname.startsWith("/ranking")) activeTab = "ranking";
  if (pathname.startsWith("/profile")) activeTab = "profile";

  if (pathname.startsWith("/assignments") || pathname.startsWith("/assignment"))
    activeTab = "assignments";
  // ルート('/')や'(tabs)'直下のときも課題タブをアクティブ扱いにする
  if (pathname === "/" || pathname === "/(tabs)") activeTab = "assignments";
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Slot />
      <FooterNav
        activeTab={activeTab}
        onTabPress={handleTabPress}
        onSearchPress={handleSearchPress}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    // Expo Router の自動生成 Tabs を完全にオーバーライド
    position: "relative",
    zIndex: 999,
  },
});
