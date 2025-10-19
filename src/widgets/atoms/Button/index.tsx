import { THEME } from "@/src/shared/styles/theme";
import React from "react";
import {
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = "primary",
  size = "md",
  disabled = false,
  style,
  textStyle,
}) => {
  const buttonStyle = [
    styles.base,
    styles[variant],
    styles[size],
    disabled && styles.disabled,
    style,
  ];

  const textStyleCombined = [
    styles.text,
    styles[`${variant}Text`],
    styles[`${size}Text`],
    disabled && styles.disabledText,
    textStyle,
  ];

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Text style={textStyleCombined}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: THEME.borderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },

  // Variants
  primary: {
    backgroundColor: THEME.colors.primary[500],
  },
  secondary: {
    backgroundColor: THEME.colors.secondary[500],
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: THEME.colors.primary[500],
  },

  // Sizes
  sm: {
    paddingVertical: THEME.spacing.sm,
    paddingHorizontal: THEME.spacing.md,
  },
  md: {
    paddingVertical: THEME.spacing.md,
    paddingHorizontal: THEME.spacing.lg,
  },
  lg: {
    paddingVertical: THEME.spacing.lg,
    paddingHorizontal: THEME.spacing.xl,
  },

  // Text styles
  text: {
    fontWeight: THEME.fontWeight.medium,
  },
  primaryText: {
    color: THEME.colors.text.inverse,
  },
  secondaryText: {
    color: THEME.colors.text.inverse,
  },
  outlineText: {
    color: THEME.colors.primary[500],
  },

  // Size text styles
  smText: {
    fontSize: THEME.fontSize.sm,
  },
  mdText: {
    fontSize: THEME.fontSize.md,
  },
  lgText: {
    fontSize: THEME.fontSize.lg,
  },

  // Disabled styles
  disabled: {
    opacity: 0.5,
  },
  disabledText: {
    opacity: 0.7,
  },
});

