import React from 'react';
import { View, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { CustomText } from '../../atoms/Text';
import { THEME } from '../../../shared/styles/theme';

interface UserCardMinimalProps {
  user: {
    id: string;
    nickname: string;
    avatar?: string;
    level: number;
    title: string;
    department?: string;
    grade?: number;
  };
  onPress?: () => void;
  showLevel?: boolean;
  showDepartment?: boolean;
}

export const UserCardMinimal: React.FC<UserCardMinimalProps> = ({
  user,
  onPress,
  showLevel = true,
  showDepartment = false,
}) => {
  const CardComponent = onPress ? TouchableOpacity : View;

  return (
    <CardComponent
      style={styles.container}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={styles.avatarContainer}>
        {user.avatar ? (
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <CustomText variant="h3" color="inverse">
              {user.nickname.charAt(0).toUpperCase()}
            </CustomText>
          </View>
        )}
      </View>
      
      <View style={styles.content}>
        <CustomText variant="body" weight="medium">
          {user.nickname}
        </CustomText>
        
        {showLevel && (
          <CustomText variant="caption" color="secondary">
            Lv.{user.level} {user.title}
          </CustomText>
        )}
        
        {showDepartment && user.department && (
          <CustomText variant="caption" color="tertiary">
            {user.department} {user.grade}年
          </CustomText>
        )}
      </View>
    </CardComponent>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: THEME.spacing.md,
    backgroundColor: THEME.colors.background.primary,
    borderRadius: THEME.borderRadius.lg,
    marginBottom: THEME.spacing.sm,
    ...THEME.shadows.sm,
  },
  avatarContainer: {
    marginRight: THEME.spacing.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: THEME.colors.primary[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
});

