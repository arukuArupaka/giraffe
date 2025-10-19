import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '../../../shared/styles/theme';

interface IconProps {
  name: keyof typeof Ionicons.glyphMap;
  size?: number;
  color?: string;
  onPress?: () => void;
  style?: ViewStyle;
}

export const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color = THEME.colors.text.primary,
  onPress,
  style,
}) => {
  if (onPress) {
    return (
      <TouchableOpacity
        style={[styles.touchable, style]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Ionicons name={name} size={size} color={color} />
      </TouchableOpacity>
    );
  }

  return <Ionicons name={name} size={size} color={color} style={style} />;
};

const styles = StyleSheet.create({
  touchable: {
    padding: THEME.spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

