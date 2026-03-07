import AchievementScreen from "@/src/screens/AchievementScreen";
import { Stack } from "expo-router";
import React from "react";

export default function AchievementsPage() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <AchievementScreen />
    </>
  );
}
