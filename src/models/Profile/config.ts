import { ProfileFieldConfig } from "./types";

// 学部ごとの学科マッピング
export const DEPARTMENT_MAJORS_MAP: Record<string, string[] | null> = {
  法学部: null,
  産業社会学部: null,
  国際関係学部: ["国際関係学科", "アメリカン大学・立命館大学国際連携学科"],
  文学部: null, // プロトタイプでは学域選択を省略
  映像学部: null,
  経済学部: null,
  スポーツ健康科学部: null,
  食マネジメント学部: null,
  政策科学部: null,
  総合心理学部: null,
  グローバル教養学部: null,
  経営学部: ["経営学科", "国際経営学科"],
  理工学部: [
    "数理科学科",
    "物理科学科",
    "電気電子工学科",
    "電子情報工学科",
    "機械工学科",
    "ロボティクス学科",
    "環境都市工学科",
    "建築都市デザイン学科",
  ],
  情報理工学部: null, // プロトタイプではコース選択を省略
  生命科学部: ["応用化学科", "生物工学科", "生命情報学科", "生命医科学科"],
  薬学部: ["薬学科", "創薬科学科"],
};

// 学部名の選択肢を生成
const departmentOptions = Object.keys(DEPARTMENT_MAJORS_MAP).map((dept) => ({
  label: dept,
  value: dept,
}));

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
    label: "学部・学科",
    type: "dropdown",
    placeholder: "学部を選んでください",
    options: departmentOptions,
    subField: {
      id: "departmentDetail",
      label: "学科名",
      placeholder: "学科を選んでください",
      options: [], // 動的に設定される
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
