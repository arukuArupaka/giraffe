import { ProfileFieldConfig } from "./types";

export const PROFILE_FIELDS: ProfileFieldConfig[] = [
  {
    id: "nickname",
    label: "ニックネーム",
    type: "text",
    placeholder: "ニックネームを入力してください",
    maxLength: 20,
    editRoute: "/profile/edit/nickname",
  },
  {
    id: "grade",
    label: "回生",
    type: "dropdown",
    placeholder: "回生を選んでください",
    options: [
      { label: "1回生", value: "1回生" },
      { label: "2回生", value: "2回生" },
      { label: "3回生", value: "3回生" },
      { label: "4回生", value: "4回生" },
      { label: "修士1回生", value: "修士1回生" },
      { label: "修士2回生", value: "修士2回生" },
      { label: "博士課程", value: "博士課程" },
    ],
    editRoute: "/profile/edit/grade",
  },
  {
    id: "department",
    label: "学部名",
    type: "dropdown",
    placeholder: "学部を選んでください",
    options: [
      { label: "理工学部", value: "理工学部" },
      { label: "情報理工学部", value: "情報理工学部" },
      { label: "経済学部", value: "経済学部" },
      { label: "経営学部", value: "経営学部" },
      { label: "法学部", value: "法学部" },
      { label: "文学部", value: "文学部" },
      { label: "国際関係学部", value: "国際関係学部" },
      { label: "産業社会学部", value: "産業社会学部" },
      { label: "政策科学部", value: "政策科学部" },
      { label: "総合心理学部", value: "総合心理学部" },
      { label: "グローバル教養学部", value: "グローバル教養学部" },
      { label: "映像学部", value: "映像学部" },
      { label: "薬学部", value: "薬学部" },
      { label: "生命科学部", value: "生命科学部" },
      { label: "スポーツ健康科学部", value: "スポーツ健康科学部" },
    ],
    subField: {
      id: "departmentDetail",
      label: "学科名",
      placeholder: "学科を選んでください",
      options: [
        { label: "数理科学科", value: "数理科学科" },
        { label: "物理科学科", value: "物理科学科" },
        { label: "電気電子工学科", value: "電気電子工学科" },
        { label: "電子情報工学科", value: "電子情報工学科" },
        { label: "機械工学科", value: "機械工学科" },
        { label: "ロボティクス学科", value: "ロボティクス学科" },
        { label: "環境都市工学科", value: "環境都市工学科" },
        { label: "建築都市デザイン学科", value: "建築都市デザイン学科" },
        { label: "都市システム工学科", value: "都市システム工学科" },
      ],
    },
    editRoute: "/profile/edit/department",
  },
  {
    id: "hometown",
    label: "出身地",
    type: "text",
    placeholder: "出身地を入力してください",
    editRoute: "/profile/edit/hometown",
  },
  {
    id: "lab",
    label: "研究室",
    type: "text",
    placeholder: "研究室を入力してください",
    editRoute: "/profile/edit/lab",
  },
  {
    id: "email",
    label: "メールアドレス",
    type: "email",
    placeholder: "メールアドレスを入力してください",
    keyboardType: "email-address",
    editRoute: "/profile/edit/email",
  },
];

// 新しいフィールドを追加する際は、この配列に追加するだけでOK
export const addProfileField = (field: ProfileFieldConfig) => {
  PROFILE_FIELDS.push(field);
};
