import React from "react";
import {
  Image,
  ImageSourcePropType,
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { THEME } from "../../../constants/theme";
import { Icon } from "../../atoms/Icon";
import { CustomText } from "../../atoms/Text";

interface UserProfile {
  id: string;
  nickname: string;
  level: number;
  title: string;
  university?: string;
  department?: string;
  departmentDetail?: string;
  grade?: number;
  hometown?: string;
  avatar?: string | ImageSourcePropType;
}

interface UserProfileModalProps {
  visible: boolean;
  user: UserProfile | null;
  onClose: () => void;
}

const resolveAvatarSource = (
  avatar?: string | ImageSourcePropType,
): ImageSourcePropType | undefined => {
  if (!avatar) {
    return undefined;
  }
  return typeof avatar === "string" ? { uri: avatar } : avatar;
};

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  visible,
  user,
  onClose,
}) => {
  if (!user) return null;

  const avatarSource = resolveAvatarSource(user.avatar);

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <View style={styles.modalContainer}>
          <TouchableOpacity
            activeOpacity={1}
            style={styles.modalContent}
            onPress={(e) => e.stopPropagation()}
          >
            {/* 閉じるボタン */}
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Icon name="close" size={28} color={THEME.colors.text.primary} />
            </TouchableOpacity>

            {/* アイコンと名前 */}
            <View style={styles.header}>
              <View style={styles.avatarContainer}>
                {avatarSource ? (
                  <Image source={avatarSource} style={styles.avatar} />
                ) : (
                  <View style={styles.avatarPlaceholder}>
                    <CustomText variant="h1" color="inverse">
                      {user.nickname.charAt(0).toUpperCase()}
                    </CustomText>
                  </View>
                )}
              </View>

              <CustomText
                variant="h2"
                weight="semibold"
                style={styles.nickname}
              >
                {user.nickname}
              </CustomText>
            </View>

            {/* プロフィール情報 */}
            <View style={styles.infoContainer}>
              <View style={styles.infoRow}>
                <Icon name="star" size={20} color={THEME.colors.primary[500]} />
                <CustomText variant="body" style={styles.infoLabel}>
                  レベル：
                </CustomText>
                <CustomText variant="body" weight="medium">
                  Lv.{user.level} {user.title}
                </CustomText>
              </View>

              {user.university && (
                <View style={styles.infoRow}>
                  <Icon
                    name="school"
                    size={20}
                    color={THEME.colors.text.secondary}
                  />
                  <CustomText variant="body" style={styles.infoLabel}>
                    大学：
                  </CustomText>
                  <CustomText variant="body" weight="medium">
                    {user.university}
                  </CustomText>
                </View>
              )}

              {user.department && (
                <View style={styles.infoRow}>
                  <Icon
                    name="business"
                    size={20}
                    color={THEME.colors.text.secondary}
                  />
                  <CustomText variant="body" style={styles.infoLabel}>
                    学部：
                  </CustomText>
                  <CustomText variant="body" weight="medium">
                    {user.department}
                  </CustomText>
                </View>
              )}

              {user.departmentDetail && (
                <View style={styles.infoRow}>
                  <Icon
                    name="book"
                    size={20}
                    color={THEME.colors.text.secondary}
                  />
                  <CustomText variant="body" style={styles.infoLabel}>
                    学科：
                  </CustomText>
                  <CustomText variant="body" weight="medium">
                    {user.departmentDetail}
                  </CustomText>
                </View>
              )}

              {user.grade && (
                <View style={styles.infoRow}>
                  <Icon
                    name="calendar"
                    size={20}
                    color={THEME.colors.text.secondary}
                  />
                  <CustomText variant="body" style={styles.infoLabel}>
                    学年：
                  </CustomText>
                  <CustomText variant="body" weight="medium">
                    {user.grade}回生
                  </CustomText>
                </View>
              )}

              {user.hometown && (
                <View style={styles.infoRow}>
                  <Icon
                    name="location"
                    size={20}
                    color={THEME.colors.text.secondary}
                  />
                  <CustomText variant="body" style={styles.infoLabel}>
                    出身地：
                  </CustomText>
                  <CustomText variant="body" weight="medium">
                    {user.hometown}
                  </CustomText>
                </View>
              )}
            </View>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "85%",
    maxWidth: 400,
  },
  modalContent: {
    backgroundColor: THEME.colors.background.primary,
    borderRadius: THEME.borderRadius.xl,
    padding: THEME.spacing.xl,
    ...THEME.shadows.lg,
  },
  closeButton: {
    position: "absolute",
    top: THEME.spacing.md,
    right: THEME.spacing.md,
    zIndex: 1,
    padding: THEME.spacing.xs,
  },
  header: {
    alignItems: "center",
    marginBottom: THEME.spacing.xl,
  },
  avatarContainer: {
    marginBottom: THEME.spacing.md,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: THEME.colors.primary[500],
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: THEME.colors.primary[500],
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: THEME.colors.primary[600],
  },
  nickname: {
    textAlign: "center",
  },
  infoContainer: {
    gap: THEME.spacing.md,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: THEME.spacing.xs,
  },
  infoLabel: {
    marginLeft: THEME.spacing.sm,
    marginRight: THEME.spacing.xs,
    color: THEME.colors.text.secondary,
    minWidth: 60,
  },
});
