import { ProfileFieldEdit } from "@/src/components/pages/ProfileFieldEdit";
import { PROFILE_FIELDS } from "@/src/models/Profile/config";

export default function EmailEdit() {
  const fieldConfig = PROFILE_FIELDS.find((f) => f.id === "email")!;

  return (
    <ProfileFieldEdit
      fieldConfig={fieldConfig}
      currentValue="ri------@ed.ritsmei.ac.jp"
    />
  );
}
