import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { THEME } from "../src/constants/theme";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar
        style="dark"
        backgroundColor={THEME.colors.background.primary}
        translucent={false}
      />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: "#FFD900",
          },
          headerTintColor: THEME.colors.text.primary,
          headerBackButtonDisplayMode: "minimal",
          headerTitle: "しめきりん",
          headerTitleStyle: {
            fontWeight: THEME.fontWeight.semibold,
            color: "#ffffff",
          },
          // headerStatusBarHeight: 0,
        }}
      />
    </SafeAreaProvider>
  );
}
