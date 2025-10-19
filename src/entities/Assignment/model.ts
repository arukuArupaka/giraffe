import { Assignment, AssignmentGroup, AssignmentStats } from './types';

export class AssignmentModel {
  static createAssignment(data: Partial<Assignment>): Assignment {
    return {
      id: data.id || '',
      userId: data.userId || '',
      subject: data.subject || '',
      dayOfWeek: data.dayOfWeek || '',
      period: data.period || 1,
      title: data.title || '',
      description: data.description,
      deadline: data.deadline || new Date(),
      submittedAt: data.submittedAt,
      isSubmitted: data.isSubmitted || false,
      tags: data.tags || [],
      createdAt: data.createdAt || new Date(),
      updatedAt: data.updatedAt || new Date(),
    };
  }

  static groupBySubject(assignments: Assignment[]): AssignmentGroup[] {
    const groups = assignments.reduce((acc, assignment) => {
      const existingGroup = acc.find(group => group.subject === assignment.subject);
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

