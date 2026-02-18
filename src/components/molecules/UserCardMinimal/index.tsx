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
  avatar?: string | ImageSourcePropType,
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
        <CustomText variant="body" weight="medium" style={{ color: "#fff" }}>
          {user.nickname}
        </CustomText>

        {showLevel && (
          <CustomText variant="caption" style={{ color: "#60a5fa" }}>
            Lv.{user.level} {user.title}
          </CustomText>
        )}

        {showDepartment && user.department && (
          <CustomText variant="caption" style={{ color: "#ccc" }}>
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
    padding: THEME.spacing.md,
    backgroundColor: "#222",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#fff",
    marginBottom: THEME.spacing.md,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  avatarContainer: {
    marginRight: THEME.spacing.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: "#ddd",
    backgroundColor: "#ffffff",
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: THEME.colors.primary[500],
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#ddd",
  },
  content: {
    flex: 1,
  },
});
