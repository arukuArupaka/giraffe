import { useUser } from "@/src/services/UserManagement/context";

/**
 * ユーザーのレベル情報を取得するフック
 * @param _userId - 将来の API 連携用（現在は UserContext から取得）
 */
export function useAchievements(_userId: string): { userLevel: number } {
  const { user } = useUser();
  const userLevel = user?.level ?? 1;
  return { userLevel };
}
