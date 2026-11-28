import React from "react";

export const StudentHeader = ({ student }) => {
  return (
    <div className="px-5 py-3.5 border-b border-slate-100 shrink-0">
      <div className="flex items-center gap-3.5">
        {student.photo ? (
          <img
            src={student.photo}
            alt={student.name}
            className="w-12 h-12 rounded-2xl object-cover shadow-sm shrink-0"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-lg font-bold text-white shadow-sm shadow-orange-500/20 shrink-0">
            {student.name.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="min-w-0">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight truncate">
            {student.name}
          </h2>
          <div className="flex items-center gap-2.5 mt-1">
            <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-600 rounded-full text-xs font-semibold">
              {student.class}
            </span>
            <span className="text-xs text-slate-500 font-medium">{student.phone}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
