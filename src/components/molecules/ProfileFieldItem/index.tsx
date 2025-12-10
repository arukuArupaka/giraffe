import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { THEME } from "../../../constants/theme";
import { Icon } from "../../atoms/Icon";
import { CustomText } from "../../atoms/Text";

interface ProfileFieldItemProps {
  label: string;
  value: string;
  onPress: () => void;
}

export const ProfileFieldItem: React.FC<ProfileFieldItemProps> = ({
  label,
  value,
  onPress,
}) => {
  return (
    <View style={styles.formItem}>
      <CustomText variant="caption" color="secondary" style={styles.label}>
        {label}
      </CustomText>
      <TouchableOpacity style={styles.inputContainer} onPress={onPress}>
        <CustomText style={styles.inputText} numberOfLines={1}>
          {value || `${label}を入力`}
        </CustomText>
        <Icon
          name="chevron-forward"
          size={20}
          color={THEME.colors.text.tertiary}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  formItem: {
    paddingHorizontal: THEME.spacing.lg,
    paddingVertical: THEME.spacing.sm,
  },
  label: {
    marginBottom: THEME.spacing.xs,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border.primary,
    paddingVertical: THEME.spacing.sm,
  },
  inputText: {
    flex: 1,
    fontSize: THEME.fontSize.md,
    color: THEME.colors.text.primary,
  },
});
