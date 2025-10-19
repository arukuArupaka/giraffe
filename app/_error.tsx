import React from 'react';
import { View, StyleSheet } from 'react-native';
import { CustomText } from '../src/widgets/atoms/Text';
import { Button } from '../src/widgets/atoms/Button';
import { Icon } from '../src/widgets/atoms/Icon';
import { THEME } from '../src/shared/styles/theme';
import { router } from 'expo-router';

export default function ErrorPage() {
  const handleGoHome = () => {
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <Icon name="warning" size={64} color={THEME.colors.error} />
      
      <CustomText variant="h2" weight="semibold" style={styles.title}>
        エラーが発生しました
      </CustomText>
      
      <CustomText variant="body" color="secondary" style={styles.message}>
        申し訳ございません。予期しないエラーが発生しました。
        しばらく時間をおいてから再度お試しください。
      </CustomText>
      
      <Button
        title="ホームに戻る"
        onPress={handleGoHome}
        style={styles.button}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: THEME.spacing.xl,
    backgroundColor: THEME.colors.background.secondary,
  },
  title: {
    marginTop: THEME.spacing.lg,
    marginBottom: THEME.spacing.md,
    textAlign: 'center',
  },
  message: {
    textAlign: 'center',
    marginBottom: THEME.spacing.xl,
    lineHeight: 24,
  },
  button: {
    minWidth: 200,
  },
});

