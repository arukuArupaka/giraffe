import { ProfileFieldEdit } from "@/src/components/pages/ProfileFieldEdit";
import { PROFILE_FIELDS } from "@/src/models/Profile/config";

export default function DepartmentEdit() {
  const fieldConfig = PROFILE_FIELDS.find((f) => f.id === "department")!;

  return (
    <ProfileFieldEdit
      fieldConfig={fieldConfig}
      currentValue="理工学部・電子情報工学科"
    />
  );
}
