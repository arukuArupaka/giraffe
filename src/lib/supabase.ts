import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;
if (!supabaseUrl || !supabaseAnonKey) {
  console.error("Missing Supabase environment variables!");
  console.error(
    "Please ensure .env file exists and you have restarted the Expo server (e.g. `npx expo start -c`).",
  );
}
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
