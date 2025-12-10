import { ProfileFieldEdit } from "@/src/components/pages/ProfileFieldEdit";
import { PROFILE_FIELDS } from "@/src/models/Profile/config";

export default function HometownEdit() {
  const fieldConfig = PROFILE_FIELDS.find((f) => f.id === "hometown")!;

  return <ProfileFieldEdit fieldConfig={fieldConfig} currentValue="愛知" />;
}
