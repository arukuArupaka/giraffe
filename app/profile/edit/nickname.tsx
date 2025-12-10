import { ProfileFieldEdit } from "@/src/components/pages/ProfileFieldEdit";
import { PROFILE_FIELDS } from "@/src/models/Profile/config";

export default function NicknameEdit() {
  const fieldConfig = PROFILE_FIELDS.find((f) => f.id === "nickname")!;

  return <ProfileFieldEdit fieldConfig={fieldConfig} currentValue="ひでと" />;
}
