import React from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { format, parseISO } from "date-fns";

export const DatePicker = ({ date, setDate }) => {
  const changeDate = (days) => {
    const [year, month, day] = date.split("-").map(Number);
    const d = new Date(Date.UTC(year, month - 1, day));
    d.setUTCDate(d.getUTCDate() + days);
    const yyyy = d.getUTCFullYear();
    const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(d.getUTCDate()).padStart(2, "0");
    setDate(`${yyyy}-${mm}-${dd}`);
  };

  let dayName = null;
  try {
    dayName = format(parseISO(date), "EEEE");
  } catch {
    dayName = null;
  }

  return (
    <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm w-full">
      <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 shrink-0">
        <Calendar className="w-5 h-5" />
      </div>
      <div className="flex-1 flex items-center gap-1 sm:gap-2 min-w-0">
        <button
          type="button"
          onClick={() => changeDate(-1)}
          aria-label="Previous day"
          className="p-2 hover:bg-slate-100 rounded-xl shrink-0 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 text-slate-600" />
        </button>
        <div className="flex-1 min-w-0 px-1">
          <p className="text-xs font-medium text-slate-500 mb-0.5 truncate flex items-center gap-1.5">
            <span>Attendance date</span>
            {dayName && <span className="text-emerald-600 font-semibold">({dayName})</span>}
          </p>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="bg-transparent border-none p-0 text-sm font-bold text-slate-900 focus:ring-0 w-full min-w-0 outline-none"
          />
        </div>
        <button
          type="button"
          onClick={() => changeDate(1)}
          aria-label="Next day"
          className="p-2 hover:bg-slate-100 rounded-xl shrink-0 transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 text-slate-600" />
        </button>
      </div>
    </div>
  );
};
