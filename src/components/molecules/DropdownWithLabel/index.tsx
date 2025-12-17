import React, { useState } from "react";
import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { THEME } from "../../../constants/theme";
import { Icon } from "../../atoms/Icon";
import { CustomText } from "../../atoms/Text";

interface DropdownOption {
  label: string;
  value: string;
}

interface DropdownWithLabelProps {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  options: DropdownOption[];
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  style?: ViewStyle;
}

export const DropdownWithLabel: React.FC<DropdownWithLabelProps> = ({
  label,
  value,
  onValueChange,
  options,
  placeholder,
  error,
  disabled = false,
  style,
}) => {
  const [showOptions, setShowOptions] = useState(false);

  const selectedOption = options.find((opt) => opt.value === value);
  const displayValue = selectedOption ? selectedOption.label : "";

  return (
    <View style={[styles.container, style]}>
      <CustomText variant="label" style={styles.label}>
        {label}
      </CustomText>
      <TouchableOpacity
        style={[
          styles.dropdown,
          error && styles.dropdownError,
          disabled && styles.dropdownDisabled,
        ]}
        onPress={() => !disabled && setShowOptions(!showOptions)}
        disabled={disabled}
      >
        <TextInput
          style={styles.dropdownInput}
          value={displayValue}
          placeholder={placeholder}
          placeholderTextColor={THEME.colors.text.tertiary}
          editable={false}
          pointerEvents="none"
        />
        <Icon
          name="chevron-down"
          size={20}
          color={THEME.colors.text.tertiary}
        />
      </TouchableOpacity>

      {showOptions && (
        <View style={styles.optionsList}>
          {options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={styles.optionItem}
              onPress={() => {
                onValueChange(option.value);
                setShowOptions(false);
              }}
            >
              <CustomText variant="body">{option.label}</CustomText>
              {value === option.value && (
                <Icon name="checkmark" size={20} color="#60a5fa" />
              )}
            </TouchableOpacity>
          ))}
        </View>
      )}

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
  label: {
    marginBottom: THEME.spacing.xs,
    color: THEME.colors.text.secondary,
  },
  dropdown: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.background.primary,
    borderWidth: 1,
    borderColor: THEME.colors.border.primary,
    borderRadius: THEME.borderRadius.md,
    padding: THEME.spacing.md,
    minHeight: 50,
  },
  dropdownError: {
    borderColor: THEME.colors.error,
  },
  dropdownDisabled: {
    opacity: 0.5,
    backgroundColor: THEME.colors.gray[100],
  },
  dropdownInput: {
    flex: 1,
    fontSize: THEME.fontSize.md,
    color: THEME.colors.text.primary,
    padding: 0,
  },
  optionsList: {
    backgroundColor: THEME.colors.background.primary,
    borderWidth: 1,
    borderColor: THEME.colors.border.primary,
    borderRadius: THEME.borderRadius.md,
    marginTop: THEME.spacing.xs,
    maxHeight: 200,
  },
  optionItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: THEME.spacing.md,
    paddingHorizontal: THEME.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border.primary,
  },
  errorText: {
    marginTop: THEME.spacing.xs,
  },
});
