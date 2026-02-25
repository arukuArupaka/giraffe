import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AchievementScreen from "../screens/AchievementScreen";
// ...existing imports...

const Stack = createNativeStackNavigator();

export type RootStackParamList = {
  // ...existing code...（既存の画面）
  Achievement: undefined; // ← 追加
};

export const AppNavigator = () => {
  return (
    <Stack.Navigator>
      {/* ...existing screens... */}
      <Stack.Screen
        name="Achievement"
        component={AchievementScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
