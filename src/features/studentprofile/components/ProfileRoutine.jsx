import React from "react";
import { Clock, Calendar } from "lucide-react";
export const ProfileRoutine = ({ routines, studentClass }) => {
    const batchRoutines = routines
        .filter((r) => r.className === studentClass)
        .sort((a, b) => {
        const days = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
        const dayDiff = days.indexOf(a.day) - days.indexOf(b.day);
        if (dayDiff !== 0)
            return dayDiff;
        return a.startTime.localeCompare(b.startTime);
    });
    if (batchRoutines.length === 0)
        return null;
    return (<div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-xs shrink-0">
          <Calendar className="w-4 h-4"/>
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-900">Class schedule</h3>
          <p className="text-xs text-slate-400">Weekly batch routine</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {batchRoutines.map((routine) => (<div key={routine.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50/70 border border-slate-100">
            <div className="flex flex-col items-center justify-center w-11 h-11 bg-white rounded-xl border border-slate-100 shrink-0">
              <span className="text-[11px] font-bold text-indigo-600 uppercase">
                {routine.day.slice(0, 3)}
              </span>
              <span className="text-[9px] text-slate-400">Day</span>
            </div>

            <div className="flex-1 min-w-0">
              {routine.subject && (<span className="inline-block px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-full text-[11px] font-semibold mb-1">
                  {routine.subject}
                </span>)}
              <div className="flex items-center gap-1.5 text-slate-500">
                <Clock className="w-3 h-3 text-slate-400 shrink-0"/>
                <span className="text-xs font-medium truncate">
                  {routine.startTime} - {routine.endTime}
                </span>
              </div>
            </div>

            <div className="w-1 h-7 rounded-full bg-indigo-500 shrink-0"/>
          </div>))}
      </div>
    </div>);
};
