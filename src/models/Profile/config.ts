import { ProfileFieldConfig } from "./types";

// 文学部・1回生の学域
const LIT_PROGRAMS = [
  "人間研究学域",
  "日本文学研究学域",
  "日本史研究学域",
  "東アジア研究学域",
  "国際文化学域",
  "地域研究学域",
  "国際コミュニケーション学域",
  "言語コミュニケーション学域",
];

// 文学部・2回生以上の専攻
const LIT_MAJORS = [
  "哲学・倫理学専攻",
  "教育人間学専攻",
  "日本文学専攻",
  "日本語情報学専攻",
  "日本史学専攻",
  "考古学・文化遺産専攻",
  "中国文学・思想専攻",
  "東洋史学専攻",
  "現代東アジア言語・文化専攻",
  "英米文学専攻",
  "ヨーロッパ・イスラーム史専攻",
  "文化芸術専攻",
  "地理学専攻",
  "地域観光学専攻",
  "英語圏文化専攻",
  "国際英語専攻",
  "コミュニケーション表現専攻",
  "言語学・日本語教育専攻",
];

// 情報理工学部のコース
const ISE_COURSES = [
  "未配属",
  "システムアーキテクトコース",
  "セキュリティ・ネットワークコース",
  "社会システムデザインコース",
  "実世界情報コース",
  "メディア情報コース",
  "知能情報コース",
  "情報システムグローバルコース",
];

// 学部ごとの学科マッピング
export const DEPARTMENT_MAJORS_MAP: Record<string, string[] | null> = {
  法学部: null,
  産業社会学部: null,
  国際関係学部: ["国際関係学科", "アメリカン大学・立命館大学国際連携学科"],
  文学部: LIT_MAJORS, // デフォルトは2回生以上（専攻）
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
  情報理工学部: ISE_COURSES,
  生命科学部: ["応用化学科", "生物工学科", "生命情報学科", "生命医科学科"],
  薬学部: ["薬学科", "創薬科学科"],
};

/**
 * 学部と学年に応じた所属リストを返す関数
 * @param faculty 学部名
 * @param grade 学年（"1回生", "2回生", etc.）
 * @returns 選択可能な所属リスト
 */
export const getDepartmentOptions = (
  faculty: string,
  grade: string
): string[] | null => {
  // 文学部の場合は学年によって分岐
  if (faculty === "文学部") {
    // 1回生の場合は学域を返す
    if (grade === "1回生") {
      return LIT_PROGRAMS;
    }
    // 2回生以上の場合は専攻を返す
    return LIT_MAJORS;
  }

  // その他の学部は通常のマッピングを返す
  return DEPARTMENT_MAJORS_MAP[faculty];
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
