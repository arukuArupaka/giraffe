import React from "react";
import { ProfileFieldConfig } from "../../../models/Profile/types";
import { ProfileFieldEditUI } from "./ui";

interface ProfileFieldEditProps {
  fieldConfig: ProfileFieldConfig;
  currentValue: string;
}

export const ProfileFieldEdit: React.FC<ProfileFieldEditProps> = (props) => {
  return <ProfileFieldEditUI {...props} />;
};
