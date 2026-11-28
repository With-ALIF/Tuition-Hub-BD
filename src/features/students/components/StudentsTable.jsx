import React from "react";
import { StudentCard } from "./StudentCard";
import { EmptyState } from "./EmptyState";

export const StudentsTable = ({ students, onEdit, onDelete }) => {
  return (
    <div>
      {students.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center shadow-sm">
          <EmptyState />
        </div>
      )}
    </div>
  );
};
