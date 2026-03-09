---
description: Expo RouterプロジェクトをFSD準拠へ段階移行するための実装ルールを読み込む
---

以下のルールに従って、**Expo Router + React Native**前提で実装してください。
不明点があれば質問してください。

---

## 1. ファイル構成

### 方針

- `app` は薄く保ち、Container呼び出しのみ
- 画面実装は `src/page-components` に集約
- 共通UIは `src/shared/ui` と `src/widgets` に分離
- ドメイン型・ドメインロジックは `src/entities` に集約
- 一時的に既存 `src/components/*` を残して段階移行

### ファイル構成

```text
app/
├── _layout.tsx
├── _error.tsx
├── index.tsx
├── login.tsx
├── achievements.tsx
├── stats.tsx
├── (tabs)/
│   ├── _layout.tsx
│   ├── assignments.tsx
│   ├── friends.tsx
│   ├── ranking.tsx
│   └── profile.tsx
├── assignment/
│   ├── [id].tsx
│   └── create.tsx
├── friend/
│   ├── _layout.tsx
│   └── search.tsx
└── profile/
    ├── settings.tsx
    └── edit/
        ├── index.tsx
        ├── nickname.tsx
        ├── grade.tsx
        ├── department.tsx
        ├── hometown.tsx
        ├── lab.tsx
        └── email.tsx

src/
├── page-components/
│   ├── assignments/
│   │   ├── home/
│   │   │   ├── ui/HomeContainer.tsx
│   │   │   ├── ui-block/
│   │   │   ├── dummy-data/
│   │   │   └── model/
│   │   ├── detail/
│   │   │   ├── ui/DetailContainer.tsx
│   │   │   └── ui-block/
│   │   └── register/
│   │       ├── ui/RegisterContainer.tsx
│   │       └── ui-block/
│   ├── friends/
│   │   ├── home/
│   │   └── search/
│   ├── ranking/
│   │   └── home/
│   ├── profile/
│   │   ├── home/
│   │   ├── edit/
│   │   ├── edit-field/
│   │   └── settings/
│   ├── statistics/
│   │   └── home/
│   ├── achievements/
│   │   └── home/
│   └── auth/
│       └── login/
├── widgets/
│   ├── footer-nav/
│   └── app-header/
├── features/
│   ├── assignment-filter/
│   ├── friend-search/
│   └── profile-save/
├── entities/
│   ├── assignment/
│   ├── friend/
│   ├── ranking/
│   ├── profile/
│   ├── statistics/
│   └── user/
├── shared/
│   ├── ui/
│   ├── lib/
│   ├── config/
│   ├── types/
│   └── utils/
└── legacy/                      # 段階移行中のみ
    ├── components/
    ├── models/
    ├── services/
    └── repositories/
```

---

## 2. app層のルール

- `app/**/*.tsx` は画面Containerを return するだけにする
- 画面ロジック、表示ロジック、ダミーデータは `src/page-components/**` に置く
- `Stack.Screen` 設定などルーティング固有設定のみ `app` で許可

例:

```tsx
// app/(tabs)/ranking.tsx
import { HomeContainer } from "@/src/page-components/ranking/home/ui/HomeContainer";

export default function RankingTab() {
  return <HomeContainer />;
}
```

---

## 3. 命名ルール

- slice内Container: `HomeContainer`, `DetailContainer`, `RegisterContainer`, `EditContainer`, `SearchContainer`
- slice外に公開する場合のみ `XxxxContainer`
- ui-block名: kebab-case（例: `ranking-list`, `period-tabs`）
- 分離コンポーネント: `XxxxPanel`
- widgetsメイン: `XxxxWidget`

---

## 4. dummy-dataの配置

### 原則

- 画面専用の仮データは **そのslice配下** に置く
- 配置: `src/page-components/[slice]/[screen]/dummy-data/*.ts`

### ルール

- ダミーデータ用型は同ファイルに置いてよい
- 複数画面で使う核型は `src/entities/*/model/types.ts` に置く
- API接続時に消すロジックは `// TODO: API呼び出し` を残す

---

## 5. 型定義の置き方（推奨）

- ドメイン共通型: `src/entities/[domain]/model/types.ts`
- 画面専用型: `src/page-components/[slice]/[screen]/model/types.ts`
- 一時型（ダミーデータ専用）: `dummy-data/*.ts` 内

使い分け:

1. 複数機能で再利用するなら `entities`
2. その画面だけなら `page-components/.../model`
3. すぐ消えるなら `dummy-data` 内

---

## 6. UI実装ルール

### 基本

- UIは **NativeWindベース** で実装する（`tailwind.config.js`, `global.css`, `babel.config.js`）
- 画面UIは `StyleSheet` を基本に記述し、`className` は補助的に使う（`src/components/pages/**/ui.tsx`, `src/page-components/**/ui/*.tsx`）
- 共通UIは `src/shared/ui/` へ集約する（`src/shared/ui/components/*`, `src/shared/ui/form-fields/*`）
- ボタンは `icon + text` を基本にする（`src/shared/ui/components/button/*`）
- 空状態UIは共通化する（`src/shared/ui/components/empty-design/*`）
- 削除確認は共通モーダル化する（`src/shared/ui/components/delete-confirm-modal/*`）
- iOS/Android両対応を前提に、片方でのみ成立する実装を避ける（`src/shared/lib/platform/*`）

### アイコン規約

- アイコンライブラリは **`@expo/vector-icons/Ionicons` に統一** する（`src/components/atoms/Icon/index.tsx`）
- 各画面で直接 `Ionicons` を呼ばず、必ず共通 `Icon` コンポーネント経由で使う（`src/components/atoms/Icon/index.tsx`）
- 新しいアイコン名の追加は `Icon` コンポーネントの型定義を更新してから使う（`src/components/atoms/Icon/index.tsx`）

### レイアウト

- 画面ルートは `flex: 1`
- スクロール領域は `ScrollView`/`FlatList` で分離
- Safe area を考慮する
- タップ領域は最小 `44x44` を目安に確保する
- キーボード表示時は `KeyboardAvoidingView` などで入力欄の隠れを防ぐ
- iOS/Androidの見た目差は `Platform.select` で吸収する

### アニメーション（Reanimated）

- `react-native-reanimated` を**頻繁に使用**する（タブ、FAB、カード、モーダル、リスト表示切替）
- まず `scale` / `opacity` / `translate` の軽量アニメーションを優先する（`src/shared/lib/animation/presets.ts`）
- レイアウト全体を毎フレーム再計算する重いアニメーションは避ける
- アニメーション値は `useSharedValue`、スタイルは `useAnimatedStyle` に集約する（`src/shared/lib/animation/hooks/*`）
- 画面共通のモーション定義は再利用可能なプリセットとして管理する（`src/shared/lib/animation/presets.ts`）
- 画面固有モーションは各画面の `lib` に置く（`src/page-components/[slice]/[screen]/lib/animation.ts`）
- 初期導入時は以下を必須にする

1. `babel.config.js` に `react-native-reanimated/plugin` を追加（最後に配置）
2. ルートレイアウトに `react-native-reanimated` の import を置く（`app/_layout.tsx`）
3. 変更後は `npx expo start -c` でキャッシュクリア起動

### ナビゲーションUI

- 全体ナビゲーションは `widgets` に配置
- 画面固有ヘッダーは `page-components` 内 `ui-block/header` へ分離

---

## 7. 禁止事項

- バレルファイル（`index.ts`/`index.tsx`）の乱用
- 依存方向を壊すimport
- 一時実装をコメントなしで残すこと

---

## 8. 段階移行手順（実行順）

1. `src/components/pages/*` を `src/page-components/*` へ移動
2. `src/components/organisms/*` を `src/widgets/*` へ移動
3. `src/models/*` を `src/entities/*` へ移動
4. `src/services/*`, `src/repositories/*`, `src/utils/*` を `src/shared/*` へ整理
5. `src/navigation`, `src/navigations`, `src/screens`, `src/pages` の重複を解消

移行中は import の互換レイヤーを一時許可し、段階的に削除する。

---

これらのルールに従ってデモUIを作成してください。
不明点があれば質問してください。

---

## 読み込み完了後の返信

以下のように返信してください：

```text
▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀
  ▄██▄
 ██◉◉██   FSD Design System v1 — Loaded
 ▀████▀   最高のプロダクトを作りましょう。
 ▄█▀▀█▄   何からデザインしますか？
▀▀ ▀▀ ▀▀
▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀
```
