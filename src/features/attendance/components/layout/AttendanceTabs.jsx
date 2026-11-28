import React from "react";
import { UserCheck, History, CalendarDays } from "lucide-react";
import { cn } from "../../../../lib/utils";

export const AttendanceTabs = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: "mark", label: "Mark Attendance", shortLabel: "Mark", icon: UserCheck },
    { id: "history", label: "History", shortLabel: "History", icon: History },
    { id: "calendar", label: "Calendar", shortLabel: "Calendar", icon: CalendarDays },
  ];

  return (
    <div className="grid grid-cols-3 w-full sm:w-auto sm:inline-flex items-center gap-1 p-1 bg-slate-100 rounded-2xl border border-slate-200/70">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center justify-center gap-1.5 sm:gap-2 px-2 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer",
              isActive
                ? "bg-white text-indigo-600 shadow-xs"
                : "text-slate-500 hover:text-slate-800"
            )}
          >
            <Icon className={cn("w-4 h-4 shrink-0", isActive ? "text-indigo-600" : "text-slate-400")} />
            <span className="sm:hidden">{tab.shortLabel}</span>
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};
