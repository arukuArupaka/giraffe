import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { THEME } from "../../../constants/theme";
import { ProfileFieldConfig } from "../../../models/Profile/types";
import { NavigationService } from "../../../repositories/navigation";
import { Icon } from "../../atoms/Icon";
import { CustomText } from "../../atoms/Text";

interface ProfileFieldEditUIProps {
  fieldConfig: ProfileFieldConfig;
  currentValue: string;
}

export const ProfileFieldEditUI: React.FC<ProfileFieldEditUIProps> = ({
  fieldConfig,
  currentValue,
}) => {
  const [value, setValue] = useState(currentValue);
  const [subValue, setSubValue] = useState("");

  const isDropdown = fieldConfig.type === "dropdown";
  const fieldName = fieldConfig.label;
  const placeholder = fieldConfig.placeholder;
  const maxLength = fieldConfig.maxLength;
  const keyboardType = fieldConfig.keyboardType || "default";
  const options = fieldConfig.options || [];
  const subFieldName = fieldConfig.subField?.label;
  const subPlaceholder = fieldConfig.subField?.placeholder;

  const remainingChars = maxLength ? maxLength - value.length : null;

  const handleSave = () => {
    // TODO: 保存処理
    NavigationService.navigate("/profile/edit");
  };

  const handleCancel = () => {
    NavigationService.navigate("/profile/edit");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.header}>
        <CustomText variant="h3" weight="semibold">
          プロフィール
        </CustomText>
      </View>

      <ScrollView style={styles.content}>
        {isDropdown ? (
          <View style={styles.dropdownSection}>
            <CustomText
              variant="body"
              weight="medium"
              style={styles.sectionTitle}
            >
              {fieldName}：
            </CustomText>
            <TouchableOpacity style={styles.dropdown}>
              <TextInput
                style={styles.dropdownInput}
                value={value}
                placeholder={placeholder}
                placeholderTextColor={THEME.colors.text.tertiary}
                editable={false}
              />
              <Icon
                name="chevron-down"
                size={20}
                color={THEME.colors.text.tertiary}
              />
            </TouchableOpacity>

            {subFieldName && (
              <>
                <View style={styles.subFieldTitle}>
                  <CustomText
                    variant="body"
                    weight="medium"
                    style={styles.sectionTitle}
                  >
                    {subFieldName}：
                  </CustomText>
                </View>
                <TouchableOpacity style={styles.dropdown}>
                  <TextInput
                    style={styles.dropdownInput}
                    value={subValue}
                    placeholder={subPlaceholder}
                    placeholderTextColor={THEME.colors.text.tertiary}
                    editable={false}
                  />
                  <Icon
                    name="chevron-down"
                    size={20}
                    color={THEME.colors.text.tertiary}
                  />
                </TouchableOpacity>
              </>
            )}
          </View>
        ) : (
          <View style={styles.inputSection}>
            <View style={styles.fieldHeader}>
              <CustomText variant="body" color="secondary">
                現在の{fieldName}：
              </CustomText>
              <CustomText
                variant="body"
                weight="medium"
                style={styles.currentValue}
              >
                {currentValue || "未設定"}
              </CustomText>
            </View>
            {maxLength && (
              <CustomText
                variant="caption"
                color="secondary"
                style={styles.charCount}
              >
                残り文字数：{remainingChars}
              </CustomText>
            )}
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={setValue}
              placeholder={placeholder}
              placeholderTextColor={THEME.colors.text.tertiary}
              maxLength={maxLength}
              keyboardType={keyboardType}
              autoCapitalize={
                keyboardType === "email-address" ? "none" : "sentences"
              }
              autoFocus
            />
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <CustomText
            variant="body"
            weight="semibold"
            style={styles.saveButtonText}
          >
            保存
          </CustomText>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background.secondary,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: THEME.spacing.lg,
    paddingVertical: THEME.spacing.md,
    backgroundColor: THEME.colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border.primary,
  },
  content: {
    flex: 1,
  },
  inputSection: {
    backgroundColor: THEME.colors.background.primary,
    padding: THEME.spacing.lg,
  },
  fieldHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: THEME.spacing.xs,
  },
  currentValue: {
    color: "#60a5fa",
    marginLeft: THEME.spacing.xs,
  },
  charCount: {
    textAlign: "right",
    marginBottom: THEME.spacing.md,
  },
  input: {
    backgroundColor: THEME.colors.background.primary,
    borderWidth: 1,
    borderColor: THEME.colors.border.primary,
    borderRadius: THEME.borderRadius.md,
    padding: THEME.spacing.md,
    fontSize: THEME.fontSize.md,
    color: THEME.colors.text.primary,
    minHeight: 50,
  },
  dropdownSection: {
    backgroundColor: THEME.colors.background.primary,
    padding: THEME.spacing.lg,
  },
  sectionTitle: {
    marginBottom: THEME.spacing.sm,
  },
  subFieldTitle: {
    marginTop: THEME.spacing.lg,
  },
  dropdown: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.background.primary,
    borderWidth: 1,
    borderColor: THEME.colors.border.primary,
    borderRadius: THEME.borderRadius.md,
    padding: THEME.spacing.md,
  },
  dropdownInput: {
    flex: 1,
    fontSize: THEME.fontSize.md,
    color: THEME.colors.text.primary,
    padding: 0,
  },
  footer: {
    padding: THEME.spacing.lg,
    backgroundColor: THEME.colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border.primary,
  },
  saveButton: {
    backgroundColor: "#60a5fa",
    paddingVertical: THEME.spacing.sm,
    borderRadius: THEME.borderRadius.md,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#ffffff",
    fontSize: THEME.fontSize.md,
  },
});
