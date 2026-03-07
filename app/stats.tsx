import { StatisticsPage } from "@/src/components/pages/StatisticsPage";
import { StatisticsProvider } from "@/src/services/StatisticsManagement/context";
import { Stack } from "expo-router";
import React from "react";

export default function StatsScreen() {
  return (
    <StatisticsProvider>
      <Stack.Screen
        options={{
          title: "統計情報",
        }}
      />
      <StatisticsPage />
    </StatisticsProvider>
  );
}
