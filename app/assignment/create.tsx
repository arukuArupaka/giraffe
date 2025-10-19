import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { CustomText } from '../../src/widgets/atoms/Text';
import { Button } from '../../src/widgets/atoms/Button';
import { InputWithLabel } from '../../src/widgets/molecules/InputWithLabel';
import { THEME } from '../../src/shared/styles/theme';
import { NavigationService } from '../../src/shared/lib/navigation';

export default function AssignmentCreatePage() {
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    dayOfWeek: '',
    period: '',
    deadline: '',
    description: '',
  });

  const handleSave = () => {
    // 課題保存のロジック
    NavigationService.goBack();
  };

  const handleCancel = () => {
    NavigationService.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <CustomText variant="h2" weight="semibold" style={styles.title}>
          課題を追加
        </CustomText>

        <InputWithLabel
          label="課題タイトル"
          value={formData.title}
          onChangeText={(text) => setFormData({ ...formData, title: text })}
          placeholder="例: データベース設計レポート"
        />

        <InputWithLabel
          label="授業名"
          value={formData.subject}
          onChangeText={(text) => setFormData({ ...formData, subject: text })}
          placeholder="例: データベース"
        />

        <InputWithLabel
          label="曜日"
          value={formData.dayOfWeek}
          onChangeText={(text) => setFormData({ ...formData, dayOfWeek: text })}
          placeholder="例: 月曜日"
        />

        <InputWithLabel
          label="何限目"
          value={formData.period}
          onChangeText={(text) => setFormData({ ...formData, period: text })}
          placeholder="例: 3限目"
        />

        <InputWithLabel
          label="締切日"
          value={formData.deadline}
          onChangeText={(text) => setFormData({ ...formData, deadline: text })}
          placeholder="例: 2024-01-15"
        />

        <InputWithLabel
          label="詳細（任意）"
          value={formData.description}
          onChangeText={(text) => setFormData({ ...formData, description: text })}
          placeholder="課題の詳細や注意事項"
          multiline
          numberOfLines={3}
        />

        <View style={styles.buttonContainer}>
          <Button
            title="キャンセル"
            onPress={handleCancel}
            variant="outline"
            style={styles.cancelButton}
          />
          <Button
            title="保存"
            onPress={handleSave}
            style={styles.saveButton}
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
    padding: THEME.spacing.lg,
  },
  title: {
    marginBottom: THEME.spacing.xl,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: THEME.spacing.md,
    marginTop: THEME.spacing.xl,
  },
  cancelButton: {
    flex: 1,
  },
  saveButton: {
    flex: 1,
  },
});

