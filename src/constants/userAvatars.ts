import { ImageSourcePropType } from "react-native";

const DEFAULT_AVATAR = require("@/assets/images/owl.png") as ImageSourcePropType;

const USER_AVATAR_MAP: Record<string, ImageSourcePropType> = {
  "1": require("@/assets/images/fox.png"),
  "2": require("@/assets/images/lion.png"),
  "3": require("@/assets/images/panda.png"),
  "4": require("@/assets/images/giraffe.png"),
  "5": require("@/assets/images/wolf.png"),
  "6": require("@/assets/images/dog.png"),
  "7": require("@/assets/images/owl.png"),
};

export const getUserAvatar = (userId: string): ImageSourcePropType => {
  return USER_AVATAR_MAP[userId] ?? DEFAULT_AVATAR;
};

export const userAvatarMap = USER_AVATAR_MAP;
export const defaultAvatar = DEFAULT_AVATAR;
