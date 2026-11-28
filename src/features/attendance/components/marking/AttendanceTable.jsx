import React from "react";
import { StudentRow } from "./StudentRow";

export const AttendanceTable = ({ students, records, sessions, onStatusChange }) => {
  if (sessions.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-sm text-slate-500 font-medium">
          No active classes found for this date.
        </p>
      </div>
    );
  }

  const renderedStudents = new Set();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {sessions.map((routine) => {
        const routineTime = routine.startTime || "10:00";
        const batchStudents = students.filter((s) => {
          if (routine.student_id) {
            return s.id === routine.student_id;
          }
          const isMatch = s.class === routine.className || s.name === routine.className;
          const trackingKey = `${s.id}_${routineTime}`;
          return isMatch && !renderedStudents.has(trackingKey);
        });

        if (batchStudents.length === 0) return null;

        return (
          <div
            key={`${routine.id}_${routineTime}`}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-4"
          >
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex items-start gap-2.5 min-w-0">
                <div className="w-1.5 h-5 mt-0.5 rounded-full bg-indigo-500 shrink-0" />
                <div className="min-w-0">
                  <h5 className="text-sm sm:text-[15px] font-bold text-slate-900 leading-snug break-words">
                    {routine.className}
                  </h5>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">
                    {routineTime} • {routine.subject || "Class"}
                  </p>
                </div>
              </div>
              <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full shrink-0">
                {batchStudents.length} {batchStudents.length === 1 ? "student" : "students"}
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {batchStudents.map((student) => {
                const trackingKey = `${student.id}_${routineTime}`;
                renderedStudents.add(trackingKey);

                const recordKey = `${student.id}_${routineTime}`;
                let realStatus = records[recordKey];
                let caughtUpDate;

                if (!realStatus) {
                  const caughtUpKey = Object.keys(records).find((k) =>
                    k.startsWith(`${student.id}_CaughtUp_`)
                  );
                  if (caughtUpKey) {
                    realStatus = records[caughtUpKey];
                    const parts = caughtUpKey.split("_");
                    caughtUpDate = parts[parts.length - 1];
                  }
                }

                return (
                  <StudentRow
                    key={`${student.id}_${routine.id}`}
                    student={student}
                    currentStatus={realStatus}
                    caughtUpDate={caughtUpDate}
                    onStatusChange={(id, status) =>
                      onStatusChange(id, status, routineTime)
                    }
                  />
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
