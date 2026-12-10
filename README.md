# 🦒 しめきりん

> **課題の締切や提出状況を管理し、レベルやランキングなどのゲーム要素を通じて、大学生活の課題に取り組みやすくすること**を目指すモバイルアプリです。

---

## 📋 Project Information

| 項目 | 内容 |
| --- | --- |
| プロジェクト名 | しめきりん（Giraffe） |
| 開発形態 | チーム開発（4名） |
| 開発期間 | 約6か月 |
| 担当 | フロントエンド実装 |
| プラットフォーム | iOS・Android（Expo Webにも対応） |
| 使用技術 | React Native、Expo、TypeScript、Expo Router、AsyncStorage、Git、GitHub |

---

## 🎯 Background & Concept

大学の課題は、授業ごとに締切や提出方法が異なり、未提出の課題や締切が近い課題を把握し続けるのが大変です。しめきりんでは、課題の締切と提出状況を一覧で確認できるようにし、提出を経験値やレベル、称号につなげることで、日々の課題管理を続けやすくすることを目指しています。

友達やランキングを通じて、周囲の学生と進捗を共有することもコンセプトの一つです。

---

## 📌 Requirements

アプリで目指す要件は次のとおりです。

- 課題を授業名・課題名・締切・提出方法などで整理する
- 未提出・提出済みの状態や、締切までの日数を確認する
- 経験値、レベル、称号、実績を通じて課題への取り組みを可視化する
- 友達やランキングを通じた進捗共有を想定する
- プロフィールや提出状況を確認する

---

## ✨ Main Features

- **課題一覧**：すべて・未提出・提出済みで課題を絞り込み
- **締切の確認**：締切日と、締切までの日数または超過日数を表示
- **課題の登録画面**：授業名、課題名、締切、内容、提出方法・形式を入力
- **プロフィール編集**：ニックネーム、学部・学科、学年などの項目を編集
- **レベル・称号・実績**：経験値に応じたレベルや称号、実績を表示
- **友達画面**：友達一覧やプロフィールを表示し、ユーザーID検索画面へ移動
- **ランキング画面**：順位、経験値、提出数を表示
- **統計情報**：提出履歴のグラフ、科目別完了率などを表示
- **通知画面**：お知らせや通知を確認する画面

---

## 📷 Screenshots

### ホーム画面

<img width="222" height="480" alt="S__19922947_0" src="https://github.com/user-attachments/assets/17203b11-514e-4bb6-b0d9-47388c10bb59" />

### 課題詳細画面

<img width="222" height="480" alt="S__19922953_0" src="https://github.com/user-attachments/assets/78ae605f-bcff-48b6-bba5-64d5ac676118" />

### 統計情報画面

<img width="222" height="480" alt="S__19922955_0" src="https://github.com/user-attachments/assets/d3f5a5e7-45d6-41ab-bdbc-3d6d90beac7e" />

### プロフィール入力画面

<img width="222" height="480" alt="S__19922951_0" src="https://github.com/user-attachments/assets/b853f39a-f7d9-42b5-8ee6-980dace80249" />

---

## 🛠️ Technology Stack

| 技術 | 用途 |
| --- | --- |
| React Native | iOS・Android向けの画面実装 |
| Expo | アプリの開発・実行環境 |
| TypeScript | 課題、ユーザーなどのデータ型定義 |
| Expo Router | ファイルベースの画面ルーティング |
| React Context / `useState` | 機能別・画面内の状態管理 |
| AsyncStorage | プロフィール編集画面の一部データ保存 |
| React Native Reanimated | ナビゲーションなどのアニメーション |
| `react-native-gifted-charts` | 統計画面のグラフ表示 |
| Git / GitHub | バージョン管理・チーム開発 |

---

## 🏗️ Architecture & Design

### Application Architecture

`app/`にExpo Routerの画面ルートを置き、画面や共通UIを`src/`に分けています。

```text
Expo Router（app/）
      ↓
画面コンポーネント（src/components/pages/）
      ↓
共通UI（atoms / molecules / organisms）
      ↓
機能別Context・モデル・ユーティリティ
      ↓
AsyncStorage / APIクライアント（利用箇所は限定的）
```

### Directory Structure

| ディレクトリ | 役割 |
| --- | --- |
| `app/` | Expo Routerの画面とルーティング |
| `src/components/atoms/` | ボタン、テキスト、アイコンなどの基本UI |
| `src/components/molecules/` | 入力欄や通知カードなどの組み合わせUI |
| `src/components/organisms/` | フッターナビゲーション、プロフィールモーダルなど |
| `src/components/pages/` | 画面単位のコンポーネントとUI |
| `src/models/` | 課題、ユーザー、友達、ランキングなどの型・モデル |
| `src/services/` | 機能別Context、APIクライアント、エンドポイント |
| `src/repositories/` | AsyncStorage操作、ナビゲーション補助 |
| `src/hooks/` | 独自フック |
| `src/utils/` | 実績などの共通ロジック |
| `src/constants/` | テーマ、色、アバター設定 |
| `assets/images/` | アイコン、アバター、画面イメージ |
| `docs/` | プロフィール編集に関する資料 |

**Domain Models**

```text
User 1 ── * Assignment
User * ── * User（FriendがuserId・friendIdで関係を表す）

User * ── * Group（Group.membersにユーザーIDを保持）
GroupMember（グループメンバー情報の型）
Achievement（実績の型・定義）
```

`Assignment`には`userId`があり、`Friend`は`userId`と`friendId`を持つ関係データとして定義されています。`Group`は`members`にユーザーIDの配列を持ち、`GroupMember`の型も定義されています。

**Derived Data**

- `Ranking`：ユーザーID、経験値、提出数、順位、学期などを持つランキング表示用データ。順位は`RankingModel`で経験値順に計算します。
- `Statistics`：提出数や科目別完了率などの統計表示用データ。

### State Management

機能ごとのReact Context Providerと操作関数を定義しています。また、画面内だけで完結する状態には`useState`を使っています。

---

## 💡 Technical Highlights

### 1. 締切と提出状況を軸にした課題管理

`Assignment`型で締切日、提出状態、提出日、提出方法・形式などを定義しています。`AssignmentModel`には、締切までの日数や期限超過の計算、授業ごとのグループ化、提出状況の集計を実装しています。課題一覧画面では提出状態による絞り込みと締切の目安を表示します。

### 2. 課題管理とゲーム要素を結びつける設計

`UserModel`では経験値からレベルを計算し、レベルに応じた称号を返します。実績には必要レベルを設定し、ランキングでは経験値を基準に順位を計算します。これらのロジックは、課題やユーザーの型と分けて実装しています。

### 3. 友達・グループでの共有を見据えたデータ設計

`Friend`型では`userId`と`friendId`でユーザー間の関係を表し、リクエスト中・承認済み・ブロックの状態を定義しています。`Group`と`GroupMember`の型、および友達・グループ操作を想定したAPIエンドポイントも用意しています。

### 4. 再利用性を意識したUIコンポーネント設計

ボタンやテキストなどを`atoms`、入力欄などを`molecules`、ナビゲーションやモーダルを`organisms`として整理しています。テーマや共通コンポーネントを各画面で利用し、画面単位のUIと基本的な部品を分けた構成にしています。

---

## 🎨 UI/UX Design

- 課題・友達・ランキング・プロフィールをフッターナビゲーションから選べる
- 課題一覧で提出状況と締切の目安を確認し、優先して取り組む課題を見つけやすくする
- プロフィールやランキングで、レベル・称号・経験値・提出数を確認できる
- 統計画面で、提出履歴や科目ごとの完了率を振り返る
- ナビゲーションのアニメーションで、操作時に視覚的なフィードバックを与える

---

## 🚧 Development Status & Future Development

現在は画面、データモデル、機能ごとの状態管理を中心に実装しています。認証やバックエンドとの通信を含むアプリ全体のデータ連携は未接続です。
以下は、今後の構想です。

- 課題の作成・編集・削除を状態管理および永続化に接続
- ログイン・新規登録画面を実際の認証処理に接続
- 友達検索・リクエスト・グループ機能を実データで動作させる
- ランキングや統計を課題・提出データと連携
- APIクライアントと定義済みエンドポイントをバックエンドに接続
- 画面・モデル・状態管理のテストを整備

---

## 🚀 Setup & Run

```bash
npm ci
npm run start
```

起動後、Expo CLIから実行先を選択してください。個別の起動コマンドも利用できます。

```bash
npm run ios
npm run android
npm run web
```

Lintは次のコマンドで実行できます。

```bash
npm run lint
```

---

## 🔒 Repository

- Repository: [arukuArupaka/giraffe](https://github.com/arukuArupaka/giraffe)
