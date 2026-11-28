import React from "react";
import { cn } from "../../../../lib/utils";
export const MonthTabs = ({ months, selectedMonth, setSelectedMonth, }) => {
    return (<div className="p-6 border-b border-slate-100 bg-slate-50/10 overflow-x-auto flex items-center gap-3">
      {months.map((month) => (<button key={month} onClick={() => setSelectedMonth(month)} className={cn("px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all", selectedMonth === month
                ? "bg-slate-900 text-white shadow-lg"
                : "bg-white text-slate-400 border border-slate-100 hover:border-slate-200")}>
          {month}
        </button>))}
    </div>);
};
