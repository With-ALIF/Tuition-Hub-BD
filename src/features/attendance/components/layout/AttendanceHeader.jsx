import React from "react";
import { UserCheck } from "lucide-react";

export const AttendanceHeader = () => {
  return (
    <div className="flex items-center gap-3.5">
      <div className="w-11 h-11 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 shrink-0">
        <UserCheck className="w-5 h-5" />
      </div>
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
          Attendance
        </h1>
        <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
          Student presence management
        </p>
      </div>
    </div>
  );
};
