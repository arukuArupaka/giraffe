import { useEffect, useState } from "react";
// import { supabase } from '../lib/supabase'; // 将来的に追加

export const useAchievements = (userId: string) => {
  const [userLevel, setUserLevel] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 将来的にSupabaseから取得
    // const fetchUserLevel = async () => {
    //   const { data } = await supabase
    //     .from('users')
    //     .select('level')
    //     .eq('id', userId)
    //     .single();
    //   setUserLevel(data?.level || 0);
    //   setLoading(false);
    // };
    // fetchUserLevel();

    // モックデータ（将来 Supabase に差し替え）
    setUserLevel(18);
    setLoading(false);
  }, [userId]);

  return { userLevel, loading };
};
