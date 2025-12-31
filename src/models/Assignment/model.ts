import { Assignment, AssignmentGroup, AssignmentStats } from "./types";

export class AssignmentModel {
  static createAssignment(data: Partial<Assignment>): Assignment {
    return {
      id: data.id || "",
      userId: data.userId || "",
      subject: data.subject || "",
      dayOfWeek: data.dayOfWeek || "",
      period: data.period || 1,
      title: data.title || "",
      description: data.description,
      content: data.content,
      deadline: data.deadline || new Date(),
      submittedAt: data.submittedAt,
      isSubmitted: data.isSubmitted || false,
      tags: data.tags || [],
      submissionMethod: data.submissionMethod,
      submissionFormat: data.submissionFormat,
      attachments: data.attachments || [],
      createdAt: data.createdAt || new Date(),
      updatedAt: data.updatedAt || new Date(),
    };
  }

  /**
   * 締切日から残り日数を計算する関数
   * @param deadline 締切日（Dateオブジェクトまたは文字列）
   * @returns 残り日数（正の数=未来、0=今日、負の数=過去）
   */
  static calculateDaysLeft(deadline: Date | string): number {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // 時刻をリセット

    const deadlineDate =
      typeof deadline === "string" ? new Date(deadline) : deadline;
    deadlineDate.setHours(0, 0, 0, 0); // 時刻をリセット

    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return diffDays;
  }

  /**
   * Date型の締切日をYYYY-MM-DD形式の文字列に変換
   */
  static formatDeadline(deadline: Date): string {
    return deadline.toISOString().split("T")[0];
  }

  /**
   * YYYY-MM-DD形式の文字列をDate型に変換
   */
  static parseDeadline(deadlineStr: string): Date {
    return new Date(deadlineStr);
  }

  static groupBySubject(assignments: Assignment[]): AssignmentGroup[] {
    const groups = assignments.reduce((acc, assignment) => {
      const existingGroup = acc.find(
        (group) => group.subject === assignment.subject
      );
      if (existingGroup) {
        existingGroup.assignments.push(assignment);
        existingGroup.totalCount++;
        if (assignment.isSubmitted) {
          existingGroup.submittedCount++;
        }
      } else {
        acc.push({
          subject: assignment.subject,
          assignments: [assignment],
          totalCount: 1,
          submittedCount: assignment.isSubmitted ? 1 : 0,
        });
      }
      return acc;
    }, [] as AssignmentGroup[]);

    return groups;
  }

  static calculateStats(assignments: Assignment[]): AssignmentStats {
    const now = new Date();
    return assignments.reduce(
      (stats, assignment) => {
        stats.total++;
        if (assignment.isSubmitted) {
          stats.submitted++;
        } else if (assignment.deadline < now) {
          stats.overdue++;
        } else {
          stats.pending++;
        }
        return stats;
      },
      { total: 0, submitted: 0, pending: 0, overdue: 0 }
    );
  }

  static isOverdue(assignment: Assignment): boolean {
    return !assignment.isSubmitted && assignment.deadline < new Date();
  }

  static getDaysUntilDeadline(assignment: Assignment): number {
    const now = new Date();
    const diffTime = assignment.deadline.getTime() - now.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
}
