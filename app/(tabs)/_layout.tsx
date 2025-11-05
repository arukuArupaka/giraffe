import { Slot, usePathname, useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

import { FooterNav } from "@/src/components/organisms/FooterNav";

export default function TabsLayout() {
  const router = useRouter();
  const pathname = usePathname();

  const handleTabPress = (tabId: string) => {
    switch (tabId) {
      case "home":
        router.push("/");
        break;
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

  let activeTab = "home";
  if (pathname.startsWith("/friends")) activeTab = "friends";
  if (pathname.startsWith("/ranking")) activeTab = "ranking";
  if (pathname.startsWith("/profile")) activeTab = "profile";

  if (pathname.startsWith("/assignments") || pathname.startsWith("/assignment"))
    activeTab = "assignments";
  if (pathname === "/") activeTab = "home";
  return (
    <View style={styles.container}>
      <Slot />
      <FooterNav activeTab={activeTab} onTabPress={handleTabPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
