import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { CustomText } from '../../src/widgets/atoms/Text';
import { Button } from '../../src/widgets/atoms/Button';
import { InputWithLabel } from '../../src/widgets/molecules/InputWithLabel';
import { THEME } from '../../src/shared/styles/theme';
import { NavigationService } from '../../src/shared/lib/navigation';

export default function SettingsPage() {
  const handleSaveSettings = () => {
    // 設定保存のロジック
    NavigationService.goBack();
  };

  const handleLogout = () => {
    // ログアウトのロジック
    NavigationService.navigate('/login');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <CustomText variant="h3" weight="semibold" style={styles.sectionTitle}>
          通知設定
        </CustomText>
        
        <View style={styles.settingItem}>
          <CustomText variant="body">課題締切リマインダー</CustomText>
          <CustomText variant="caption" color="secondary">
            締切日の1日前に通知
          </CustomText>
        </View>
        
        <View style={styles.settingItem}>
          <CustomText variant="body">友達の提出通知</CustomText>
          <CustomText variant="caption" color="secondary">
            友達が課題を提出した時に通知
          </CustomText>
        </View>
        
        <View style={styles.settingItem}>
          <CustomText variant="body">レベルアップ通知</CustomText>
          <CustomText variant="caption" color="secondary">
            レベルアップした時に通知
          </CustomText>
        </View>
      </View>

      <View style={styles.section}>
        <CustomText variant="h3" weight="semibold" style={styles.sectionTitle}>
          プライバシー設定
        </CustomText>
        
        <View style={styles.settingItem}>
          <CustomText variant="body">プロフィール公開</CustomText>
          <CustomText variant="caption" color="secondary">
            友達にプロフィールを公開
          </CustomText>
        </View>
        
        <View style={styles.settingItem}>
          <CustomText variant="body">提出状況共有</CustomText>
          <CustomText variant="caption" color="secondary">
            友達に提出状況を共有
          </CustomText>
        </View>
      </View>

      <View style={styles.section}>
        <CustomText variant="h3" weight="semibold" style={styles.sectionTitle}>
          アカウント
        </CustomText>
        
        <Button
          title="設定を保存"
          onPress={handleSaveSettings}
          style={styles.saveButton}
        />
        
        <Button
          title="ログアウト"
          onPress={handleLogout}
          variant="outline"
          style={styles.logoutButton}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background.secondary,
  },
  section: {
    backgroundColor: THEME.colors.background.primary,
    margin: THEME.spacing.lg,
    padding: THEME.spacing.lg,
    borderRadius: THEME.borderRadius.lg,
    ...THEME.shadows.sm,
  },
  sectionTitle: {
    marginBottom: THEME.spacing.md,
  },
  settingItem: {
    paddingVertical: THEME.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border.primary,
  },
  saveButton: {
    marginBottom: THEME.spacing.md,
  },
  logoutButton: {
    borderColor: THEME.colors.error,
  },
});

