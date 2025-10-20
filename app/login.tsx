import { Button } from "@/src/components/atoms/Button";
import { InputWithLabel } from "@/src/components/molecules/InputWithLabel";
import { NavigationService } from "@/src/repositories/navigation";
import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { THEME } from "../src/constants/theme";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleLogin = () => {
    // ログインのロジック
    NavigationService.navigate("/(tabs)");
  };

  const handleRegister = () => {
    NavigationService.navigate("/register");
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <InputWithLabel
            label="メールアドレス"
            value={formData.email}
            onChangeText={(text) => setFormData({ ...formData, email: text })}
            placeholder="example@university.ac.jp"
          />

          <InputWithLabel
            label="パスワード"
            value={formData.password}
            onChangeText={(text) =>
              setFormData({ ...formData, password: text })
            }
            placeholder="パスワードを入力"
            secureTextEntry
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="ログイン"
            onPress={handleLogin}
            style={styles.loginButton}
          />

          <Button
            title="新規登録"
            onPress={handleRegister}
            variant="outline"
            style={styles.registerButton}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background.secondary,
  },
  form: {
    flex: 1,
    justifyContent: "center",
    padding: THEME.spacing.xl,
  },
  header: {
    alignItems: "center",
    marginBottom: THEME.spacing.xxl,
  },
  title: {
    marginBottom: THEME.spacing.sm,
  },
  subtitle: {
    textAlign: "center",
  },
  inputContainer: {
    marginBottom: THEME.spacing.xl,
  },
  buttonContainer: {
    gap: THEME.spacing.md,
  },
  loginButton: {
    marginBottom: THEME.spacing.sm,
  },
  registerButton: {
    marginTop: THEME.spacing.sm,
  },
});
