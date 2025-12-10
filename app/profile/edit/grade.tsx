import { ProfileFieldEdit } from "@/src/components/pages/ProfileFieldEdit";
import { PROFILE_FIELDS } from "@/src/models/Profile/config";

export default function GradeEdit() {
  const fieldConfig = PROFILE_FIELDS.find((f) => f.id === "grade")!;

  return <ProfileFieldEdit fieldConfig={fieldConfig} currentValue="3回生" />;
}
