import React from "react";
import {
  StyleSheet,
  TextInput,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import { THEME } from "../../../constants/theme";
import { CustomText } from "../../atoms/Text";

interface InputWithLabelProps {
  label: string;
  labelRight?: React.ReactNode;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  maxLength?: number;
  secureTextEntry?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  error?: string;
  disabled?: boolean;
  style?: ViewStyle;
  inputStyle?: TextStyle;
}

export const InputWithLabel: React.FC<InputWithLabelProps> = ({
  label,
  labelRight,
  value,
  onChangeText,
  placeholder,
  maxLength,
  secureTextEntry = false,
  multiline = false,
  numberOfLines = 1,
  error,
  disabled = false,
  style,
  inputStyle,
}) => {
  const inputContainerStyle = [
    styles.inputContainer,
    error && styles.inputError,
    disabled && styles.inputDisabled,
    style,
  ];

  const inputStyleCombined = [
    styles.input,
    multiline && styles.inputMultiline,
    inputStyle,
  ];

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <CustomText variant="label" style={styles.label}>
          {label}
        </CustomText>
        {labelRight}
      </View>
      <View style={inputContainerStyle}>
        <TextInput
          style={inputStyleCombined}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          maxLength={maxLength}
          placeholderTextColor={THEME.colors.text.tertiary}
          secureTextEntry={secureTextEntry}
          multiline={multiline}
          numberOfLines={numberOfLines}
          editable={!disabled}
        />
      </View>
      {error && (
        <CustomText variant="caption" color="error" style={styles.errorText}>
          {error}
        </CustomText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: THEME.spacing.md,
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: {
    marginBottom: THEME.spacing.sm,
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: THEME.colors.border.primary,
    borderRadius: THEME.borderRadius.md,
    backgroundColor: THEME.colors.background.primary,
  },
  inputError: {
    borderColor: THEME.colors.error,
  },
  inputDisabled: {
    backgroundColor: THEME.colors.background.tertiary,
    opacity: 0.6,
  },
  input: {
    paddingVertical: THEME.spacing.md,
    paddingHorizontal: THEME.spacing.md,
    fontSize: THEME.fontSize.md,
    color: THEME.colors.text.primary,
  },
  inputMultiline: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  errorText: {
    marginTop: THEME.spacing.xs,
  },
});
