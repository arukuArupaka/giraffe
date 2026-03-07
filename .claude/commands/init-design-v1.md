---
description: frontend/src向けFSD準拠のデモUI作成ルールを読み込む
---

以下のルールに従って、**Next.js App Router + FSD**前提でデモUIを作成してください。
不明点があれば質問してください。

## 0. このプロジェクトの前提（現状把握）

このプロジェクトでは、`frontend/src`配下を以下の責務で整理する。

- `app`: ルーティング責務
- `page-components`: 画面実装責務
- `widgets`: 全体共通UI責務
- `features`: ユーザー操作責務
- `entities`: ドメイン責務
- `shared`: 共通基盤責務

---

## 1. ディレクトリ構造とファイル命名

### App層（Next.js App Router）

- **できるだけ薄く**する
- `app/.../page.tsx`は原則`page-components`のContainerを呼び出すだけにする
- `app`に業務ロジック・大きなUI実装を書かない

### 推奨構成

```text
frontend/src/
├── __mocks__/
├── __tests__/
├── app/
│   ├── (authenticated)/            # 認証必須ルートをここに集約
│   │   ├── assignments/
│   │   │   └── page.tsx        # return <HomeContainer />
│   │   ├── friends/
│   │   │   └── page.tsx        # return <HomeContainer />
│   │   ├── ranking/
│   │   │   └── page.tsx        # return <HomeContainer />
│   │   ├── profile/
│   │   │   └── page.tsx        # return <HomeContainer />
│   │   ├── assignment/
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx    # return <DetailContainer />
│   │   │   └── create/
│   │   │       └── page.tsx    # return <RegisterContainer />
│   │   └── layout.tsx
│   └── (public)/
│       └── login/
│           └── page.tsx        # return <LoginContainer />
├── middleware.ts
├── page-components/
│   ├── assignments/
│   │   ├── home/
│   │   │   ├── ui/
│   │   │   │   └── HomeContainer.tsx
│   │   │   ├── ui-block/
│   │   │   │   ├── status-panel/
│   │   │   │   │   └── ui/StatusPanel.tsx
│   │   │   │   ├── quick-actions/
│   │   │   │   │   └── ui/QuickActionsPanel.tsx
│   │   │   │   ├── filter-tabs/
│   │   │   │   │   ├── ui/AssignmentFilterTabs.tsx
│   │   │   │   │   └── model/types.ts
│   │   │   │   └── assignment-list/
│   │   │   │       ├── ui/AssignmentListPanel.tsx
│   │   │   │       ├── ui/components/AssignmentCard.tsx
│   │   │   │       └── model/types.ts
│   │   │   ├── dummy-data/
│   │   │   │   └── assignments.ts
│   │   │   └── model/
│   │   │       └── types.ts
│   │   ├── detail/
│   │   │   ├── ui/DetailContainer.tsx
│   │   │   └── ui-block/
│   │   │       ├── overview-panel/ui/OverviewPanel.tsx
│   │   │       └── submission-panel/ui/SubmissionPanel.tsx
│   │   └── register/
│   │       ├── ui/RegisterContainer.tsx
│   │       └── ui-block/form-panel/ui/AssignmentFormPanel.tsx
│   ├── friends/
│   │   ├── home/
│   │   │   ├── ui/HomeContainer.tsx
│   │   │   ├── ui-block/friends-list/ui/FriendsListPanel.tsx
│   │   │   ├── ui-block/request-list/ui/FriendRequestPanel.tsx
│   │   │   └── dummy-data/friends.ts
│   │   └── search/
│   │       └── ui/SearchContainer.tsx
│   ├── ranking/
│   │   └── home/
│   │       ├── ui/HomeContainer.tsx
│   │       ├── ui-block/period-tabs/ui/RankingPeriodTabs.tsx
│   │       ├── ui-block/ranking-list/ui/RankingListPanel.tsx
│   │       └── dummy-data/ranking.ts
│   ├── profile/
│   │   ├── home/ui/HomeContainer.tsx
│   │   ├── edit/ui/EditContainer.tsx
│   │   ├── edit-field/
│   │   │   ├── ui/FieldEditContainer.tsx
│   │   │   └── ui-block/field-editor/ui/ProfileFieldEditorPanel.tsx
│   │   └── settings/ui/SettingsContainer.tsx
│   ├── statistics/
│   │   └── home/
│   │       ├── ui/HomeContainer.tsx
│   │       └── ui-block/chart-panel/ui/StatisticsChartPanel.tsx
│   ├── achievements/
│   │   └── home/ui/HomeContainer.tsx
│   └── auth/
│       └── login/ui/LoginContainer.tsx
├── store/
├── widgets/
│   ├── footer-nav/
│   │   └── ui/FooterNavWidget.tsx
│   └── app-header/
│       └── ui/AppHeaderWidget.tsx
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
└── shared/
    ├── ui/
    │   ├── atoms/
    │   ├── form-fields/
    │   └── components/
    ├── api/
    ├── lib/
    ├── config/
    ├── types/
    └── utils/
```

`app`に`AssignmentsHomeContainer.tsx`のようなファイルを並べるのは非推奨。  
ルーティング責務とUI責務を分離するため、`app`はルート定義、`page-components`はUI実装に固定する。

### 命名の実運用ルール（重複回避）

- slice配下ではドメイン名を繰り返さない
- 例: `page-components/friends/home/ui/HomeContainer.tsx`
- import側でsliceが見えるため、`FriendsHomeContainer`のような重複命名は不要
- ただし、slice外へ単体で公開する場合のみ`XxxxContainer`の明示名を許可

### ui-blockとは

- **目的**: UIブロック単位で`model`/`lib`/`config`を閉じ込め、責務を明確化する
- **Container**: `ui/`にはContainerを配置。`widgets/`や`shared/`のimportは自由
- **スライス内分離**: 各ui-block内に`model/`や`lib/`を持たせ、ロジックと型の対応関係を明確化
- **注意**: ui-blockは「整理手段」であり、`widgets/shared`利用制限ではない

### 命名ルール

| 種類 | 命名パターン | 例 |
|------|-------------|-----|
| メインコンテナ（slice内） | `HomeContainer`, `DetailContainer`, `RegisterContainer` | `HomeContainer` |
| メインコンテナ（slice外公開時） | `XxxxContainer` | `FriendsHomeContainer` |
| ui-block名 | kebab-case | `assignment-list`, `status-panel` |
| 分離コンポーネント | `XxxxPanel` | `RankingListPanel` |
| 明確な役割がある場合 | `XxxxHeader`, `XxxxList`, `XxxxCard` | `ProfileHeader`, `FriendCard` |
| 細かいコンポーネント | `ui-block/[block]/ui/components/`配下 | `SubmissionBadge.tsx` |
| Widgetsのメイン | `XxxxWidget` | `FooterNavWidget` |

---

## 2. バックエンド接続を見据えた実装

### やること

- UI状態のみフロントで管理（`currentPage`, `filterState`, `sortState`等）
- アクション実行時は`alert()`で「xxxxxを削除（未実装）」のように表示
- コメント: `// TODO: API呼び出し`

### やらないこと

- フロントでの重いフィルター・ソート・集計実装（バックエンドで行う）
- 接続時に消す前提の複雑ロジック実装

### どうしても必要な場合

```typescript
// 今後消す==========================================
const filteredData = data.filter((item) => item.name.includes(searchQuery));
// =================================================
```

---

## 3. ダミーデータ

### 配置

`slice/dummy-data/`内に作成（`ui/`と同階層）

### ルール

- **型定義も同じファイルに書く**（後でentityの型と混乱しないようにする）
- APIレスポンス仕様がある場合は、その形に寄せる

```typescript
// page-components/assignments/home/dummy-data/assignments.ts

export interface AssignmentItem {
  id: string;
  title: string;
  subject: string;
  deadline: string;
  isSubmitted: boolean;
}

export const dummyAssignments: AssignmentItem[] = [
  {
    id: "1",
    title: "データベース設計レポート",
    subject: "データベース",
    deadline: "2026-03-20",
    isSubmitted: false,
  },
];
```

---

## 4. 型定義の配置

| 状況 | 配置場所 |
|------|----------|
| ダミーデータ用（後で消える） | `slice/dummy-data/xxx.ts`内 |
| ui-block専用の型（バックエンド接続後も残る） | `ui-block/[block]/model/types.ts` |
| ページ全体で共有する型 | `slice/model/types.ts` |
| 複数ページで共有する業務型 | `frontend/src/entities/[domain]/model/types.ts` |

---

## 5. ローディング表示

- shadcn/uiの`Skeleton`を使用
- 配置: `slice/ui/skeleton/XxxxSkeleton.tsx`
- API取得など、実際にローディングが発生する箇所にのみ作成する

```tsx
import { Skeleton } from "@/shared/ui/shadcn/ui/skeleton";

export function AssignmentListSkeleton() {
  return (
    <div className="space-y-2">
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-full" />
    </div>
  );
}
```

---

## 6. UI実装ルール

### 基本

- **shadcn/ui**をベースに作る（`frontend/src/shared/ui/shadcn/ui/`）
- 現時点で未導入の部品は既存共通UIで実装し、導入後にshadcnへ置き換える
- アイコンは**lucide-react**を使用（`<svg>`は使わない）
- ボタンは**icon + text**の構成を積極的に使う
- グラフ・チャートは**recharts**を使用
- Dialogを使う場合、DialogTriggerとDialogContentは同じコンポーネントにまとめ、open状態は内部で管理する
- ラベル付きインプットは`frontend/src/shared/ui/form-fields/ui/`にあるものを使う（パターンがない場合はここに新規追加する）
- データがない時のUI（フィルター後の空状態など）は`frontend/src/shared/ui/components/empty-design/`から適切なものを選んで使う
- 削除確認ダイアログは`frontend/src/shared/ui/components/delete-confirm-modal/`にあるものを使う（用途に応じて新規追加可）

### レイアウト

- 全体を`min-h-screen`にする
- `flex min-h-0 flex-1`で子要素に引き継ぎ、スクロール箇所を適切に管理
- 横幅は基本的に`w-full`で画面いっぱいに使う（`max-w-7xl mx-auto`のような中央寄せ+余白は避ける）

```tsx
<div className="flex min-h-screen flex-col">
  <Header />
  <main className="flex min-h-0 flex-1 flex-col">
    <section className="flex-1 overflow-auto">{/* Content */}</section>
  </main>
</div>
```

### ナビゲーションUI

- 全体で使うものは`widgets/`に配置
- 画面固有ヘッダーは対象`page-components`内`ui-block/header/`に配置

---

## 7. 禁止事項

- **バレルファイル（index.ts）による公開API**
- コンパイル速度低下を招くため禁止
- 直接ファイルパスでimportする

---

## 8. 既存構成からの移行指針

- `frontend/src/components/pages/*` -> `frontend/src/page-components/*`へ移動
- `frontend/src/components/organisms/*` -> `frontend/src/widgets/*`へ移動
- `frontend/src/components/atoms|molecules` -> `frontend/src/shared/ui/*`へ段階移行
- `frontend/src/models/*` -> `frontend/src/entities/*`へ段階移行
- `frontend/src/repositories/navigation.ts` -> `frontend/src/shared/lib/navigation/*`
- `frontend/src/repositories/storage.ts` -> `frontend/src/shared/utils/storage/*`
- `frontend/src/services/*Management/context.tsx`は用途別に分離
- 画面専用なら`page-components/[slice]/model/`
- 横断状態なら`features/`または`store/`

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
