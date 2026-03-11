import { RankingProvider } from "@/src/services/RankingSystem/context";
import React from "react";
import { RankingPageUI } from "./ui";

export const RankingPage: React.FC = () => {
  return (
    <RankingProvider>
      <RankingPageUI />
    </RankingProvider>
  );
};
