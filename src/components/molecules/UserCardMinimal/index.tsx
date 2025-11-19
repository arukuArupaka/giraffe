import React from "react";
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { THEME } from "../../../constants/theme";
import { CustomText } from "../../atoms/Text";

interface UserCardMinimalProps {
  user: {
    id: string;
    nickname: string;
    avatar?: string | ImageSourcePropType;
    level: number;
    title: string;
    department?: string;
    grade?: number;
  };
  onPress?: () => void;
  showLevel?: boolean;
  showDepartment?: boolean;
}

const resolveAvatarSource = (
  avatar?: string | ImageSourcePropType
): ImageSourcePropType | undefined => {
  if (!avatar) {
    return undefined;
  }

  return typeof avatar === "string" ? { uri: avatar } : avatar;
};

export const UserCardMinimal: React.FC<UserCardMinimalProps> = ({
  user,
  onPress,
  showLevel = true,
  showDepartment = false,
}) => {
  const CardComponent = onPress ? TouchableOpacity : View;
  const avatarSource = resolveAvatarSource(user.avatar);

  return (
    <CardComponent
      style={styles.container}
      onPress={onPress}
      activeOpacity={onPress ? 0.6 : 1}
    >
      <View style={styles.avatarContainer}>
        {avatarSource ? (
          <Image source={avatarSource} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <CustomText variant="h3" color="inverse">
              {user.nickname.charAt(0).toUpperCase()}
            </CustomText>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <CustomText variant="body" weight="medium">
          {user.nickname}
        </CustomText>

        {showLevel && (
          <CustomText variant="caption" color="secondary">
            Lv.{user.level} {user.title}
          </CustomText>
        )}

        {showDepartment && user.department && (
          <CustomText variant="caption" color="tertiary">
            {user.department} {user.grade}年
          </CustomText>
        )}
      </View>
    </CardComponent>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: THEME.spacing.md + 4,
    backgroundColor: THEME.colors.background.primary,
    borderRadius: 16,
    marginBottom: THEME.spacing.md,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
    borderWidth: 1,
    borderColor: THEME.colors.border.primary,
  },
  avatarContainer: {
    marginRight: THEME.spacing.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: THEME.colors.primary[500],
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
  },
});
