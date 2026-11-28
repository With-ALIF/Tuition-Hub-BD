import React from "react";
import { UserPlus } from "lucide-react";

export const StudentsHeader = ({ onAddClick }) => {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
          Student Management
        </h1>
        <p className="text-slate-500 mt-0.5 text-xs md:text-sm">
          Manage your active and previous students, schedules, and monthly fees.
        </p>
      </div>
      <button
        onClick={onAddClick}
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-sm active:scale-95 w-full sm:w-auto cursor-pointer"
      >
        <UserPlus className="w-4 h-4" />
        <span>Add New Student</span>
      </button>
    </header>
  );
};
