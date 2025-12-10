import { ProfileFieldEdit } from "@/src/components/pages/ProfileFieldEdit";
import { PROFILE_FIELDS } from "@/src/models/Profile/config";

export default function LabEdit() {
  const fieldConfig = PROFILE_FIELDS.find((f) => f.id === "lab")!;

  return (
    <ProfileFieldEdit fieldConfig={fieldConfig} currentValue="〇〇研究室" />
  );
}
