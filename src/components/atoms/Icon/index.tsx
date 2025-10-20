import { THEME } from "@/src/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  StyleProp,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

interface IconProps {
  name: keyof typeof Ionicons.glyphMap;
  size?: number;
  color?: string;
  onPress?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
  iconStyle?: StyleProp<TextStyle>;
}

export const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color = THEME.colors.text.primary,
  onPress,
  containerStyle,
  iconStyle,
}) => {
  if (onPress) {
    return (
      <TouchableOpacity
        style={[styles.touchable, containerStyle]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Ionicons name={name} size={size} color={color} style={iconStyle} />
      </TouchableOpacity>
    );
  }

  return <Ionicons name={name} size={size} color={color} style={iconStyle} />;
};

const styles = StyleSheet.create({
  touchable: {
    padding: THEME.spacing.sm,
    alignItems: "center",
    justifyContent: "center",
  },
});
