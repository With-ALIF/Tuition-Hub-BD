import React from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { format, parseISO } from "date-fns";
export const DatePicker = ({ date, setDate }) => {
    const changeDate = (days) => {
        const [year, month, day] = date.split('-').map(Number);
        const d = new Date(Date.UTC(year, month - 1, day));
        d.setUTCDate(d.getUTCDate() + days);
        const yyyy = d.getUTCFullYear();
        const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
        const dd = String(d.getUTCDate()).padStart(2, '0');
        setDate(`${yyyy}-${mm}-${dd}`);
    };
    return (<div className="flex items-center gap-3 sm:gap-4 bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/60 shadow-sm w-full">
      <div className="w-9 h-9 sm:w-10 sm:h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0">
        <Calendar className="w-4 h-4 sm:w-5 sm:h-5"/>
      </div>
      <div className="flex-1 flex items-center gap-1 sm:gap-2 min-w-0">
        <button onClick={() => changeDate(-1)} className="p-1.5 sm:p-2 hover:bg-slate-100 rounded-lg shrink-0">
          <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-600"/>
        </button>
        <div className="flex-1 min-w-0 px-1 sm:px-2">
          <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5 truncate flex items-center gap-1">
            <span>Attendance Date</span>
            {(() => {
            try {
                const dayName = format(parseISO(date), "EEEE");
                return <span className="text-emerald-500 font-black">({dayName})</span>;
            }
            catch (_) { }
            return null;
        })()}
          </p>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="bg-transparent border-none p-0 text-xs sm:text-sm font-bold text-slate-900 focus:ring-0 w-full min-w-0"/>
        </div>
        <button onClick={() => changeDate(1)} className="p-1.5 sm:p-2 hover:bg-slate-100 rounded-lg shrink-0">
          <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-600"/>
        </button>
      </div>
    </div>);
};
