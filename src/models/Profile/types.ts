export type ProfileFieldType = "text" | "dropdown" | "email";

export interface ProfileFieldOption {
  label: string;
  value: string;
}

export interface ProfileFieldConfig {
  id: string;
  label: string;
  type: ProfileFieldType;
  placeholder: string;
  maxLength?: number;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
  options?: ProfileFieldOption[];
  subField?: {
    id: string;
    label: string;
    placeholder: string;
    options?: ProfileFieldOption[];
  };
  editRoute: string;
}

export interface ProfileData {
  nickname: string;
  grade: string;
  department: string;
  departmentDetail?: string;
  hometown: string;
  lab: string;
  email: string;
  [key: string]: string | undefined;
}
