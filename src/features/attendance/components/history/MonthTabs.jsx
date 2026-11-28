import React from "react";
import { cn } from "../../../../lib/utils";

export const MonthTabs = ({ months, selectedMonth, setSelectedMonth }) => {
  return (
    <div className="px-5 py-3 border-b border-slate-100 overflow-x-auto flex items-center gap-2 shrink-0">
      {months.map((month) => {
        const parts = month.split(" ");
        const monthLabel = parts[0] || month;
        const yearLabel = parts[1] || "";
        const isSelected = selectedMonth === month;

        return (
          <button
            key={month}
            type="button"
            onClick={() => setSelectedMonth(month)}
            className={cn(
              "px-4 py-1.5 rounded-xl transition-all shrink-0 flex flex-col items-center justify-center min-w-[84px] cursor-pointer",
              isSelected
                ? "bg-slate-900 text-white shadow-md shadow-slate-900/15"
                : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
            )}
          >
            <span className="text-xs font-semibold leading-tight">{monthLabel}</span>
            {yearLabel && (
              <span
                className={cn(
                  "text-[11px] leading-tight mt-0.5",
                  isSelected ? "text-slate-300" : "text-slate-400"
                )}
              >
                {yearLabel}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
