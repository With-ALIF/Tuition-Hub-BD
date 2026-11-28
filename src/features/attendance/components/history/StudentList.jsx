import React from "react";
import { cn } from "../../../../lib/utils";

export const StudentList = ({
  students,
  selectedStudentId,
  setSelectedStudentId,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col lg:h-full">
      <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between shrink-0">
        <h3 className="text-sm font-bold text-slate-900">Students</h3>
        <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
          {students.length}
        </span>
      </div>
      <div className="max-h-[260px] lg:max-h-none lg:flex-1 overflow-y-auto divide-y divide-slate-100">
        {students.map((student) => {
          const isSelected = selectedStudentId === student.id;
          return (
            <button
              key={student.id}
              type="button"
              onClick={() => setSelectedStudentId(student.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 text-left transition-all hover:bg-slate-50 cursor-pointer",
                isSelected && "bg-indigo-50/60 border-r-4 border-indigo-600"
              )}
            >
              {student.photo ? (
                <img
                  src={student.photo}
                  alt={student.name}
                  className="w-9 h-9 rounded-xl object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-xs font-bold text-white shrink-0">
                  {student.name.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-900 truncate">
                  {student.name}
                </p>
                <p className="text-xs text-slate-500 truncate">{student.class}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
