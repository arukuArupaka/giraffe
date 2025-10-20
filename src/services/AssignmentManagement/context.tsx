import { AssignmentModel } from "@/src/models/Assignment/model";
import { Assignment } from "@/src/models/Assignment/types";
import React, { createContext, ReactNode, useContext, useState } from "react";

interface AssignmentContextType {
  assignments: Assignment[];
  addAssignment: (
    assignment: Omit<Assignment, "id" | "createdAt" | "updatedAt">
  ) => void;
  updateAssignment: (id: string, updates: Partial<Assignment>) => void;
  deleteAssignment: (id: string) => void;
  submitAssignment: (id: string) => void;
  getAssignmentsBySubject: (subject: string) => Assignment[];
  getOverdueAssignments: () => Assignment[];
  getUpcomingAssignments: (days: number) => Assignment[];
}

const AssignmentContext = createContext<AssignmentContextType | undefined>(
  undefined
);

interface AssignmentProviderProps {
  children: ReactNode;
}

export const AssignmentProvider: React.FC<AssignmentProviderProps> = ({
  children,
}) => {
  const [assignments, setAssignments] = useState<Assignment[]>([]);

  const addAssignment = (
    assignmentData: Omit<Assignment, "id" | "createdAt" | "updatedAt">
  ) => {
    const newAssignment = AssignmentModel.createAssignment({
      ...assignmentData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    setAssignments((prev) => [...prev, newAssignment]);
  };

  const updateAssignment = (id: string, updates: Partial<Assignment>) => {
    setAssignments((prev) =>
      prev.map((assignment) =>
        assignment.id === id
          ? { ...assignment, ...updates, updatedAt: new Date() }
          : assignment
      )
    );
  };

  const deleteAssignment = (id: string) => {
    setAssignments((prev) => prev.filter((assignment) => assignment.id !== id));
  };

  const submitAssignment = (id: string) => {
    updateAssignment(id, {
      isSubmitted: true,
      submittedAt: new Date(),
    });
  };

  const getAssignmentsBySubject = (subject: string) => {
    return assignments.filter((assignment) => assignment.subject === subject);
  };

  const getOverdueAssignments = () => {
    return assignments.filter((assignment) =>
      AssignmentModel.isOverdue(assignment)
    );
  };

  const getUpcomingAssignments = (days: number) => {
    const now = new Date();
    const futureDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);

    return assignments.filter(
      (assignment) =>
        !assignment.isSubmitted &&
        assignment.deadline >= now &&
        assignment.deadline <= futureDate
    );
  };

  const value: AssignmentContextType = {
    assignments,
    addAssignment,
    updateAssignment,
    deleteAssignment,
    submitAssignment,
    getAssignmentsBySubject,
    getOverdueAssignments,
    getUpcomingAssignments,
  };

  return (
    <AssignmentContext.Provider value={value}>
      {children}
    </AssignmentContext.Provider>
  );
};

export const useAssignment = () => {
  const context = useContext(AssignmentContext);
  if (context === undefined) {
    throw new Error("useAssignment must be used within an AssignmentProvider");
  }
  return context;
};
