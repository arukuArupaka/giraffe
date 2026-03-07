import { useUser } from "@/src/services/UserManagement/context";

/**
 * ユーザーのレベル情報を取得するフック
 * @param _userId - 将来の Supabase API 連携用（現在は UserContext から取得）
 */
export const useAchievements = (
  _userId: string,
): { userLevel: number; loading: boolean } => {
  const { user } = useUser();
  const userLevel = user?.level ?? 0;
  return { userLevel, loading: false };
};
