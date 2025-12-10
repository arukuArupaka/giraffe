# プロフィール編集機能

このディレクトリには、拡張性の高いプロフィール編集機能が実装されています。

## アーキテクチャ

### コンポーネント構造

```
src/
├── models/Profile/
│   ├── types.ts          # プロフィールフィールドの型定義
│   └── config.ts         # プロフィールフィールドの設定
├── components/
│   ├── molecules/ProfileFieldItem/  # 一覧用の項目コンポーネント
│   └── pages/
│       ├── ProfileEditPage/         # プロフィール編集一覧画面
│       └── ProfileFieldEdit/        # 個別フィールド編集画面
└── app/profile/edit/
    ├── nickname.tsx      # ニックネーム編集
    ├── grade.tsx         # 回生編集
    ├── department.tsx    # 学部・学科編集
    ├── hometown.tsx      # 出身地編集
    ├── lab.tsx           # 研究室編集
    └── email.tsx         # メールアドレス編集
```

## 新しいフィールドの追加方法

### 1. フィールド設定の追加

`src/models/Profile/config.ts` の `PROFILE_FIELDS` 配列に新しいフィールドを追加します。

```typescript
export const PROFILE_FIELDS: ProfileFieldConfig[] = [
  // ... 既存のフィールド
  {
    id: "phone", // 一意のID
    label: "電話番号", // 表示ラベル
    type: "text", // フィールドタイプ（text/dropdown/email）
    placeholder: "電話番号を入力してください",
    keyboardType: "phone-pad", // オプション: キーボードタイプ
    maxLength: 15, // オプション: 最大文字数
    editRoute: "/profile/edit/phone", // 編集画面のルート
  },
];
```

### 2. 型定義の更新（必要に応じて）

`src/models/Profile/types.ts` の `ProfileData` インターフェースに新しいフィールドを追加します。

```typescript
export interface ProfileData {
  // ... 既存のフィールド
  phone?: string; // 新しいフィールド
}
```

### 3. ルートファイルの作成

`app/profile/edit/phone.tsx` を作成します。

```typescript
import { ProfileFieldEdit } from "@/src/components/pages/ProfileFieldEdit";
import { PROFILE_FIELDS } from "@/src/models/Profile/config";

export default function PhoneEdit() {
  const fieldConfig = PROFILE_FIELDS.find((f) => f.id === "phone")!;

  return (
    <ProfileFieldEdit
      fieldConfig={fieldConfig}
      currentValue="" // 初期値
    />
  );
}
```

### 4. 完了！

これだけで新しいフィールドがプロフィール編集画面に自動的に表示され、タップで編集画面に遷移できるようになります。

## フィールドタイプ

### text

通常のテキスト入力フィールド

```typescript
{
  id: "nickname",
  label: "ニックネーム",
  type: "text",
  placeholder: "ニックネームを入力してください",
  maxLength: 20,
  editRoute: "/profile/edit/nickname",
}
```

### dropdown

ドロップダウン選択フィールド

```typescript
{
  id: "grade",
  label: "回生",
  type: "dropdown",
  placeholder: "回生を選んでください",
  options: [
    { label: "1回生", value: "1回生" },
    { label: "2回生", value: "2回生" },
  ],
  editRoute: "/profile/edit/grade",
}
```

### email

メールアドレス入力フィールド（キーボード自動設定）

```typescript
{
  id: "email",
  label: "メールアドレス",
  type: "email",
  placeholder: "メールアドレスを入力してください",
  keyboardType: "email-address",
  editRoute: "/profile/edit/email",
}
```

## サブフィールド（2 階層選択）

学部・学科のように、親フィールドの選択後にサブフィールドを表示する場合：

```typescript
{
  id: "department",
  label: "学部・学科",
  type: "dropdown",
  placeholder: "学部を選んでください",
  options: [
    { label: "理工学部", value: "理工学部" },
    // ...
  ],
  subField: {
    id: "departmentDetail",
    label: "学科名",
    placeholder: "学科を選んでください",
    options: [
      { label: "電子情報工学科", value: "電子情報工学科" },
      // ...
    ],
  },
  editRoute: "/profile/edit/department",
}
```

## 拡張のメリット

1. **設定の一元管理**: すべてのフィールド設定が `config.ts` に集約
2. **コンポーネントの再利用**: 共通の UI コンポーネントを使用
3. **型安全性**: TypeScript による型チェック
4. **保守性の向上**: 新しいフィールドの追加が簡単
5. **一貫性**: すべてのフィールドが同じ UI/UX を提供
