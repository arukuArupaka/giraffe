import { useStatistics } from "@/src/services/StatisticsManagement/context";
import React from "react";
import { StatisticsPageUI } from "./ui";

export const StatisticsPage: React.FC = () => {
  const { statistics, isLoading, error, fetchStatistics, refreshStatistics } =
    useStatistics();

  // 初回マウント時にデータを取得
  React.useEffect(() => {
    fetchStatistics("month");
  }, [fetchStatistics]);

  return (
    <StatisticsPageUI
      statistics={statistics}
      isLoading={isLoading}
      error={error}
      onRefresh={refreshStatistics}
    />
  );
};
