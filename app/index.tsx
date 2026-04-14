import { Redirect } from "expo-router";

export default function IndexRoute() {
  // Expo Go opens exp://.../--/ as '/', so redirect root to the main tab route.
  return <Redirect href="/assignments" />;
}
