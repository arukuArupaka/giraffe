import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { THEME } from "../../../constants/theme";
import { getDepartmentOptions } from "../../../models/Profile/config";
import { ProfileData, ProfileFieldConfig } from "../../../models/Profile/types";
import { StorageService } from "../../../repositories/storage";
import { Icon } from "../../atoms/Icon";
import { CustomText } from "../../atoms/Text";

const PROFILE_STORAGE_KEY = "@profile_data";

interface ProfileFieldEditUIProps {
  fieldConfig: ProfileFieldConfig;
  currentValue: string;
}

export const ProfileFieldEditUI: React.FC<ProfileFieldEditUIProps> = ({
  fieldConfig,
  currentValue,
}) => {
  const router = useRouter();
  const [value, setValue] = useState(currentValue);
  const [subValue, setSubValue] = useState("");
  const [currentGrade, setCurrentGrade] = useState("");

  // ローカルストレージから初期値を読み込み
  useEffect(() => {
    const loadData = async () => {
      const savedData = await StorageService.getItem<ProfileData>(
        PROFILE_STORAGE_KEY
      );
      if (savedData) {
        // 学年を取得（文学部の学域/専攻分岐に必要）
        if (savedData.grade) {
          setCurrentGrade(savedData.grade);
        }

        if (fieldConfig.id === "department" && savedData.department) {
          setValue(savedData.department);
          if (savedData.departmentDetail) {
            setSubValue(savedData.departmentDetail);
          }
        } else if (savedData[fieldConfig.id]) {
          setValue(savedData[fieldConfig.id] as string);
        }
      }
    };
    loadData();
  }, [fieldConfig.id]);
  const [showOptions, setShowOptions] = useState(false);
  const [showSubOptions, setShowSubOptions] = useState(false);

  const isDropdown = fieldConfig.type === "dropdown";
  const fieldName = fieldConfig.label;
  const placeholder = fieldConfig.placeholder;
  const maxLength = fieldConfig.maxLength;
  const keyboardType = fieldConfig.keyboardType || "default";
  const options = fieldConfig.options || [];

  // サブフィールドのラベルを動的に決定（文学部の場合）
  let subFieldName = fieldConfig.subField?.label;
  let subPlaceholder = fieldConfig.subField?.placeholder;

  if (fieldConfig.id === "department" && value === "文学部") {
    if (currentGrade === "1回生") {
      subFieldName = "学域";
      subPlaceholder = "学域を選んでください";
    } else {
      subFieldName = "専攻";
      subPlaceholder = "専攻を選んでください";
    }
  } else if (fieldConfig.id === "department" && value === "情報理工学部") {
    subFieldName = "コース";
    subPlaceholder = "コースを選んでください";
  }

  // 選択された学部に対応する学科リストを取得（学年も考慮）
  const availableMajors = value
    ? getDepartmentOptions(value, currentGrade)
    : null;
  const hasMajors = availableMajors && availableMajors.length > 0;
  const majorOptions = hasMajors
    ? availableMajors.map((major) => ({ label: major, value: major }))
    : [];

  const remainingChars = maxLength ? maxLength - value.length : null;

  const handleValueChange = (newValue: string) => {
    if (maxLength && newValue.length > maxLength) {
      Alert.alert(
        "文字数オーバー",
        `${fieldName}は最大${maxLength}文字までです。`,
        [{ text: "OK" }]
      );
      return;
    }
    setValue(newValue);
  };

  const handleSave = async () => {
    try {
      // 現在のプロフィールデータを取得
      const savedData = await StorageService.getItem<ProfileData>(
        PROFILE_STORAGE_KEY
      );
      const updatedData: ProfileData = savedData || {
        nickname: "",
        grade: "",
        department: "",
        departmentDetail: "",
        hometown: "",
        lab: "",
        email: "",
      };

      // 学部・学科の場合は両方を保存
      if (fieldConfig.id === "department") {
        updatedData.department = value;
        updatedData.departmentDetail = subValue;
      } else {
        updatedData[fieldConfig.id] = value;

        // 学年を変更した場合、文学部の学生であれば学科をクリア
        // （1回生→2回生以上、または2回生以上→1回生の場合、選択肢が変わるため）
        if (fieldConfig.id === "grade" && updatedData.department === "文学部") {
          updatedData.departmentDetail = "";
        }
      }

      // ローカルストレージに保存
      await StorageService.setItem(PROFILE_STORAGE_KEY, updatedData);
      router.back();
    } catch (error) {
      Alert.alert("保存エラー", "プロフィールの保存に失敗しました。");
    }
  };

  const handleCancel = () => {
    router.back();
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
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setShowOptions(!showOptions)}
            >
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

            {showOptions && (
              <View style={styles.optionsList}>
                {options.map((option, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.optionItem}
                    onPress={() => {
                      setValue(option.value);
                      setShowOptions(false);
                      // 学部を変更したら学科名を必ずクリア（選び直してもらう）
                      setSubValue("");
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
                <TouchableOpacity
                  style={[
                    styles.dropdown,
                    !hasMajors && styles.dropdownDisabled,
                  ]}
                  onPress={() =>
                    hasMajors && setShowSubOptions(!showSubOptions)
                  }
                  disabled={!hasMajors}
                >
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

                {showSubOptions && hasMajors && (
                  <View style={styles.optionsList}>
                    {majorOptions.map((option, index) => (
                      <TouchableOpacity
                        key={index}
                        style={styles.optionItem}
                        onPress={() => {
                          setSubValue(option.value);
                          setShowSubOptions(false);
                        }}
                      >
                        <CustomText variant="body">{option.label}</CustomText>
                        {subValue === option.value && (
                          <Icon name="checkmark" size={20} color="#60a5fa" />
                        )}
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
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
                {value || "未設定"}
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
              onChangeText={handleValueChange}
              placeholder={placeholder}
              placeholderTextColor={THEME.colors.text.tertiary}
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
  },
  optionItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: THEME.spacing.md,
    paddingHorizontal: THEME.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border.primary,
  },
  footer: {
    padding: THEME.spacing.lg,
    paddingBottom: THEME.spacing.xxl,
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
