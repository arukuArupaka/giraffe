export interface Assignment {
  id: string;
  userId: string;
  subject: string; // 授業名
  dayOfWeek: string; // 曜日
  period: number; // 何限目
  title: string; // 課題タイトル
  description?: string; // 課題詳細
  content?: string; // 課題内容
  deadline: Date; // 締切日
  submittedAt?: Date; // 提出日
  isSubmitted: boolean;
  tags: string[]; // タグ
  submissionMethod?: "manaba" | "respon" | "email" | "print" | "other"; // 提出方法
  submissionFormat?:
    | "pdf"
    | "word"
    | "excel"
    | "powerpoint"
    | "paper"
    | "other"; // 提出形式
  attachments?: string[]; // 添付ファイル
  createdAt: Date;
  updatedAt: Date;
}

export interface AssignmentGroup {
  subject: string;
  assignments: Assignment[];
  totalCount: number;
  submittedCount: number;
}

export interface AssignmentStats {
  total: number;
  submitted: number;
  pending: number;
  overdue: number;
}
