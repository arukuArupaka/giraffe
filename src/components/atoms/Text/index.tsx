import React from "react";
import { StyleProp, StyleSheet, Text, TextStyle } from "react-native";
import { THEME } from "../../../constants/theme";

interface TextProps {
  children: React.ReactNode;
  variant?: "h1" | "h2" | "h3" | "body" | "caption" | "label";
  color?:
    | "primary"
    | "secondary"
    | "tertiary"
    | "inverse"
    | "error"
    | "success";
  weight?: "normal" | "medium" | "semibold" | "bold";
  align?: "left" | "center" | "right";
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
}

export const CustomText: React.FC<TextProps> = ({
  children,
  variant = "body",
  color = "primary",
  weight = "normal",
  align = "left",
  style,
  numberOfLines,
}) => {
  const textStyle = [
    styles.base,
    styles[variant],
    styles[`${color}Color`],
    styles[`${weight}Weight`],
    { textAlign: align },
    style,
  ];

  return (
    <Text style={textStyle} numberOfLines={numberOfLines}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  base: {
    color: THEME.colors.text.primary,
  },

  // Variants
  h1: {
    fontSize: THEME.fontSize.xxxl,
    fontWeight: THEME.fontWeight.bold,
    lineHeight: 40,
  },
  h2: {
    fontSize: THEME.fontSize.xxl,
    fontWeight: THEME.fontWeight.bold,
    lineHeight: 32,
  },
  h3: {
    fontSize: THEME.fontSize.xl,
    fontWeight: THEME.fontWeight.semibold,
    lineHeight: 28,
  },
  body: {
    fontSize: THEME.fontSize.md,
    lineHeight: 24,
  },
  caption: {
    fontSize: THEME.fontSize.sm,
    lineHeight: 20,
  },
  label: {
    fontSize: THEME.fontSize.sm,
    fontWeight: THEME.fontWeight.medium,
    lineHeight: 20,
  },

  // Colors
  primaryColor: {
    color: THEME.colors.text.primary,
  },
  secondaryColor: {
    color: THEME.colors.text.secondary,
  },
  tertiaryColor: {
    color: THEME.colors.text.tertiary,
  },
  inverseColor: {
    color: THEME.colors.text.inverse,
  },
  errorColor: {
    color: THEME.colors.error,
  },
  successColor: {
    color: THEME.colors.success,
  },

  // Weights
  normalWeight: {
    fontWeight: THEME.fontWeight.normal,
  },
  mediumWeight: {
    fontWeight: THEME.fontWeight.medium,
  },
  semiboldWeight: {
    fontWeight: THEME.fontWeight.semibold,
  },
  boldWeight: {
    fontWeight: THEME.fontWeight.bold,
  },
});
