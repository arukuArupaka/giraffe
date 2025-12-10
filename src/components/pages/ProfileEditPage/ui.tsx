import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { THEME } from "../../../constants/theme";
import { PROFILE_FIELDS } from "../../../models/Profile/config";
import { ProfileData } from "../../../models/Profile/types";
import { NavigationService } from "../../../repositories/navigation";
import { Icon } from "../../atoms/Icon";
import { CustomText } from "../../atoms/Text";
import { ProfileFieldItem } from "../../molecules/ProfileFieldItem";

export const ProfileEditPageUI: React.FC = () => {
  // プロフィールデータを一元管理
  const [profileData, setProfileData] = useState<ProfileData>({
    nickname: "ひでと",
    grade: "3回生",
    department: "理工学部・電子情報工学科",
    hometown: "愛知",
    lab: "〇〇研究室",
    email: "ri------@ed.ritsmei.ac.jp",
  });

  const handleSave = () => {
    // TODO: プロフィール保存処理
    NavigationService.navigate("/profile");
  };

  const handleCancel = () => {
    NavigationService.navigate("/profile");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <CustomText variant="h3" weight="semibold">
          プロフィール
        </CustomText>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.avatarSection}>
          <View style={styles.avatarContainer}>
            <Image
              source={require("@/assets/images/giraffe.png")}
              style={styles.avatarImage}
            />
            <TouchableOpacity style={styles.editAvatarButton}>
              <Icon name="camera" size={20} color="#fff" />
            </TouchableOpacity>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statsRow}>
              <CustomText variant="body" weight="medium">
                Lv：5 - 上級者
              </CustomText>
            </View>
            <View style={styles.statsRow}>
              <CustomText variant="body" color="secondary">
                経験値：450
              </CustomText>
            </View>
            <View style={styles.statsRow}>
              <CustomText variant="body" color="secondary">
                提出済み：<CustomText style={styles.greenText}>23</CustomText>
              </CustomText>
            </View>
          </View>
        </View>

        <View style={styles.formSection}>
          {PROFILE_FIELDS.map((field) => (
            <ProfileFieldItem
              key={field.id}
              label={field.label}
              value={profileData[field.id] || ""}
              onPress={() => NavigationService.navigate(field.editRoute)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background.secondary,
  },
  header: {
    paddingHorizontal: THEME.spacing.lg,
    paddingVertical: THEME.spacing.md,
    backgroundColor: THEME.colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border.primary,
  },
  content: {
    flex: 1,
  },
  avatarSection: {
    flexDirection: "row",
    backgroundColor: THEME.colors.background.primary,
    paddingVertical: THEME.spacing.xl,
    paddingHorizontal: THEME.spacing.lg,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border.primary,
  },
  avatarContainer: {
    position: "relative",
    marginRight: THEME.spacing.xxl,
  },
  avatarImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: THEME.colors.border.secondary,
  },
  editAvatarButton: {
    position: "absolute",
    right: 0,
    bottom: 0,
    backgroundColor: THEME.colors.gray[500],
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: THEME.colors.background.primary,
  },
  statsContainer: {
    flex: 1,
    justifyContent: "center",
  },
  statsRow: {
    marginBottom: THEME.spacing.xs,
  },
  greenText: {
    color: "#23c02f",
    fontWeight: "700",
  },
  formSection: {
    backgroundColor: THEME.colors.background.primary,
    marginTop: THEME.spacing.md,
    paddingVertical: THEME.spacing.sm,
  },
});
