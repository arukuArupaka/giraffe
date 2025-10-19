import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { THEME } from "../src/shared/styles/theme";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" backgroundColor={THEME.colors.background.primary} />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: THEME.colors.background.primary,
          },
          headerTintColor: THEME.colors.text.primary,
          headerTitleStyle: {
            fontWeight: THEME.fontWeight.semibold,
          },
        }}
      />
    </>
  );
}
