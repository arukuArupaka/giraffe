import Ionicons from '@expo/vector-icons/Ionicons';
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, TouchableOpacity } from "react-native";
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
                // リマインド機能の処理
                console.log("Remind button pressed");
              }}
              style={styles.remindButton}
            >
              <Ionicons
                name="notifications"
                size={26}
                color="#ffffff"
              />
            </TouchableOpacity>
          ),
        }}
      />
    </SafeAreaProvider>
  );
}
const styles = StyleSheet.create({
  remindButton: {
    marginRight: 1,
    padding: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#2A2A2A",
    borderRadius: 8,
    width: 44,
    height: 44,
  },
});