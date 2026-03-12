import Ionicons from "@expo/vector-icons/Ionicons";
import { Stack, usePathname } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { THEME } from "../src/constants/theme";
import { NavigationService } from "../src/repositories/navigation";
import { UserProvider } from "../src/services/UserManagement/context";

export default function RootLayout() {
  const pathname = usePathname();

  return (
    <UserProvider>
      <SafeAreaProvider>
        <StatusBar
          style="dark"
          backgroundColor={THEME.colors.background.primary}
          translucent={false}
        />
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: "#2A2A2A",
            },
            headerTintColor: THEME.colors.text.primary,
            headerBackButtonDisplayMode: "minimal",
            headerTitle: "しめきりん",
            headerTitleStyle: {
              fontWeight: THEME.fontWeight.semibold,
              color: "#ffffff",
            },
            headerRight: () => (
              <TouchableOpacity
                onPress={() => {
                  console.log("Remind button pressed. pathname=", pathname);
                  if (pathname === "/assignment/remind") {
                    if (NavigationService.canGoBack()) {
                      NavigationService.goBack();
                    } else {
                      NavigationService.navigate("/");
                    }
                  } else {
                    NavigationService.navigate("/assignment/remind");
                  }
                }}
                style={styles.remindButton}
              >
                <Ionicons name="notifications" size={20} color="#888888" />
              </TouchableOpacity>
            ),
          }}
        />
      </SafeAreaProvider>
    </UserProvider>
  );
}
const styles = StyleSheet.create({
  remindButton: {
    marginRight: 3,
    padding: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 50,
    width: 30,
    height: 30,
    borderColor: "#888888",
    borderWidth: 2,
  },
});
